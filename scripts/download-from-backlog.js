import axios from 'axios';
import fs from 'fs/promises';
import path from 'path';
import dotenv from 'dotenv';

// 環境変数を読み込む
dotenv.config();

const BACKLOG_API_KEY = process.env.BACKLOG_API_KEY;
const BACKLOG_DOMAIN = process.env.BACKLOG_DOMAIN;
const DOCS_DIR = path.join(process.cwd(), 'docs');
const IMAGES_DIR = path.join(DOCS_DIR, 'images');

// ダウンロード対象のドキュメント ID リスト
const TARGET_DOCUMENT_IDS = [
    '019b97b557227b828087d1c03365045c',  // スタイルマネージャー手順書
    '019bb68cbc407bf7ae523216be2852e1'   // 次世代ポータルコンポーネント
];

// 各ドキュメントの保存先ディレクトリマッピング
const DOCUMENT_DIR_MAPPING = {
    '019b97b557227b828087d1c03365045c': 'style-manager',
    '019bb68cbc407bf7ae523216be2852e1': 'components'
};

/**
 * Backlog Documents API クライアント
 */
class BacklogDocumentClient {
    constructor(apiKey) {
        this.apiKey = apiKey;
        this.baseURL = `https://${BACKLOG_DOMAIN}/api/v2`;
        this.client = axios.create({
            baseURL: this.baseURL,
            params: { apiKey: this.apiKey }
        });
    }

    /**
     * ドキュメントツリーを取得
     */
    async getDocumentTree(projectKey) {
        try {
            const response = await this.client.get('/documents/tree', {
                params: { projectIdOrKey: projectKey }
            });
            return response.data;
        } catch (error) {
            console.error('ドキュメントツリーの取得に失敗:', error.message);
            throw error;
        }
    }

    /**
     * ドキュメントを取得
     */
    async getDocument(documentId) {
        try {
            const response = await this.client.get(`/documents/${documentId}`);
            return response.data;
        } catch (error) {
            console.error(`ドキュメント ${documentId} の取得に失敗:`, error.message);
            throw error;
        }
    }

    /**
     * 添付ファイルをダウンロード
     */
    async downloadAttachment(documentId, attachmentId) {
        try {
            const response = await this.client.get(
                `/documents/${documentId}/attachments/${attachmentId}`,
                { responseType: 'arraybuffer' }
            );
            return response.data;
        } catch (error) {
            console.error(`添付ファイル ${attachmentId} のダウンロードに失敗:`, error.message);
            return null;
        }
    }
}

/**
 * ファイル名をサニタイズ
 */
function sanitizeFileName(name) {
    return name
        .replace(/[<>:"/\\|?*]/g, '-')
        .replace(/\s+/g, '-')
        .replace(/\./g, '-')
        .replace(/--+/g, '--')
        .trim();
}

/**
 * ドキュメントツリーから子ドキュメント ID を取得
 */
function findChildrenInTree(tree, targetId) {
    function searchNode(node) {
        if (node.id === targetId) {
            return node.children || [];
        }

        if (node.children && node.children.length > 0) {
            for (const child of node.children) {
                const result = searchNode(child);
                if (result) return result;
            }
        }

        return null;
    }

    // activeTree の children を検索
    const activeTree = tree.activeTree || {};
    const rootChildren = activeTree.children || [];

    for (const node of rootChildren) {
        const result = searchNode(node);
        if (result) return result;
    }

    return [];
}

/**
 * 画像リンクを抽出
 */
function extractImageLinks(content) {
    const regex = /\/document\/backend\/FLUTTER\/([a-f0-9]+)\/file\/(\d+)/gi;
    const links = [];
    let match;

    while ((match = regex.exec(content)) !== null) {
        links.push({
            originalUrl: match[0],
            documentId: match[1],
            fileId: match[2]
        });
    }

    return links;
}

/**
 * 添付ファイルをダウンロードして画像リンクを更新
 */
async function downloadAndSaveAttachments(client, content, docId) {
    const imageLinks = extractImageLinks(content);

    if (imageLinks.length === 0) {
        return content;
    }

    console.log(`      🖼️  ${imageLinks.length} 個の画像を検出`);

    // ドキュメント ID ごとの画像ディレクトリを作成
    const docImageDir = path.join(IMAGES_DIR, docId);
    await fs.mkdir(docImageDir, { recursive: true });

    let updatedContent = content;
    let downloadCount = 0;

    for (const imgLink of imageLinks) {
        try {
            console.log(`         ⬇️  ダウンロード中: file ${imgLink.fileId}`);

            const fileData = await client.downloadAttachment(imgLink.documentId, imgLink.fileId);

            if (fileData) {
                const fileName = `${imgLink.fileId}.png`;
                const imagePath = path.join(docImageDir, fileName);

                await fs.writeFile(imagePath, fileData);

                const relativePath = `../images/${imgLink.documentId}/${fileName}`;

                updatedContent = updatedContent.replace(
                    new RegExp(imgLink.originalUrl.replace(/\//g, '\\/'), 'g'),
                    relativePath
                );

                downloadCount++;
                console.log(`         ✓ ${fileName}`);
            }

            await new Promise(resolve => setTimeout(resolve, 200));

        } catch (error) {
            console.error(`         ❌ 画像 ${imgLink.fileId} の処理に失敗:`, error.message);
        }
    }

    if (downloadCount > 0) {
        console.log(`      ✅ ${downloadCount} 個の画像をダウンロードしました`);
    }

    return updatedContent;
}

/**
 * ドキュメントを保存
 */
async function saveDocument(client, doc, baseDir, fileName, idMapping = {}) {
    try {
        let name;
        if (fileName) {
            name = fileName;
        } else if (doc.title) {
            name = sanitizeFileName(doc.title) + '.md';
            idMapping[doc.id] = name.replace('.md', '');
        } else {
            name = doc.id + '.md';
            idMapping[doc.id] = doc.id;
        }

        const savePath = path.join(baseDir, name);

        await fs.mkdir(baseDir, { recursive: true });

        let content = doc.plain || doc.content || '';

        // 画像をダウンロードしてリンクを更新
        content = await downloadAndSaveAttachments(client, content, doc.id);

        // Backlog 内部リンクを相対リンクに変換
        content = content.replace(/\/document\/FLUTTER\/[a-f0-9]+/gi, (match) => {
            const id = match.split('/').pop();
            const linkedFileName = idMapping[id] || id;
            return `./${linkedFileName}.md`;
        });

        await fs.writeFile(savePath, content, 'utf-8');

        const relativePath = path.relative(DOCS_DIR, savePath);
        console.log(`      ✓ ${relativePath} ${doc.title ? `(${doc.title})` : ''}`);

        return { savePath, fileName: name.replace('.md', '') };
    } catch (error) {
        console.error(`      ❌ 保存失敗: ${doc.title || doc.id}`, error.message);
        throw error;
    }
}

/**
 * ドキュメントとその子ドキュメントを再帰的にダウンロード
 */
async function downloadDocumentRecursively(client, documentId, baseDir, tree, idMapping, depth = 0, isRoot = false) {
    const indent = '   '.repeat(depth);

    try {
        // API レート制限対策
        if (depth > 0) {
            await new Promise(resolve => setTimeout(resolve, 300));
        }

        // ドキュメントを取得
        const doc = await client.getDocument(documentId);
        console.log(`${indent}📄 ${doc.title || documentId}`);

        // ドキュメントを保存
        const fileName = isRoot ? 'index.md' : null;
        await saveDocument(client, doc, baseDir, fileName, idMapping);

        // ツリーから子ドキュメントを取得
        const children = findChildrenInTree(tree, documentId);

        if (children && children.length > 0) {
            console.log(`${indent}└─ ${children.length} 個の子ページをダウンロード中...\n`);

            for (const child of children) {
                await downloadDocumentRecursively(
                    client,
                    child.id,
                    baseDir,
                    tree,
                    idMapping,
                    depth + 1,
                    false
                );
            }
        }

    } catch (error) {
        console.error(`${indent}⚠️  ドキュメント ${documentId} のダウンロードに失敗`);
    }
}

/**
 * メイン処理
 */
async function main() {
    console.log('🚀 Backlog ドキュメントをダウンロードします...\n');

    if (!BACKLOG_API_KEY) {
        console.error('❌ エラー: BACKLOG_API_KEY が設定されていません');
        console.log('📝 .env ファイルに設定してください');
        process.exit(1);
    }

    const client = new BacklogDocumentClient(BACKLOG_API_KEY);

    try {
        // ドキュメントツリーを取得
        console.log('📋 ドキュメントツリーを取得中...');
        const tree = await client.getDocumentTree('FLUTTER');
        console.log('✓ ドキュメントツリーを取得しました\n');

        // 各ターゲットドキュメントをダウンロード
        for (const documentId of TARGET_DOCUMENT_IDS) {
            const baseDir = path.join(DOCS_DIR, DOCUMENT_DIR_MAPPING[documentId] || 'misc');
            const idMapping = {};

            console.log(`\n📚 ドキュメント ${documentId} をダウンロード中...`);
            console.log(`   📁 保存先: ${path.relative(process.cwd(), baseDir)}\n`);

            // 再帰的にダウンロード
            await downloadDocumentRecursively(
                client,
                documentId,
                baseDir,
                tree,
                idMapping,
                0,
                true
            );

            // ID マッピングを保存
            const mappingPath = path.join(baseDir, '_id-mapping.json');
            await fs.writeFile(mappingPath, JSON.stringify(idMapping, null, 2), 'utf-8');
            console.log(`\n   📋 ID マッピングを保存: ${path.relative(process.cwd(), mappingPath)}`);

            // API レート制限対策
            await new Promise(resolve => setTimeout(resolve, 1000));
        }

        console.log('\n✅ ダウンロード完了!\n');
        console.log('📝 次のステップ:');
        console.log('   1. npm run translate で翻訳を実行');
        console.log('   2. npm run docs:dev でプレビュー');

    } catch (error) {
        console.error('\n❌ エラーが発生しました:', error.message);

        if (error.response) {
            console.error('API レスポンス:', error.response.data);
        }

        process.exit(1);
    }
}

// スクリプトを実行
main();
