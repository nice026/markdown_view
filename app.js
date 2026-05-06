const fileInput = document.getElementById('file-input');
const fileName = document.getElementById('file-name');
const markdownInput = document.getElementById('markdown-input');
const markdownOutput = document.getElementById('markdown-output');
const saveBtn = document.getElementById('save-btn');
const saveAsBtn = document.getElementById('save-as-btn');
const exportHtmlBtn = document.getElementById('export-html-btn');
const exportPdfBtn = document.getElementById('export-pdf-btn');

let currentFile = null;

/**
 * 渲染Markdown内容到预览区
 * @param {string} content - Markdown文本内容
 */
function renderMarkdown(content) {
    if (content.trim()) {
        const html = marked.parse(content);
        markdownOutput.innerHTML = html;
    } else {
        markdownOutput.innerHTML = '<p style="color: #999; text-align: center; padding: 40px;">请在左侧输入Markdown内容，或上传Markdown文件</p>';
    }
}

/**
 * 处理文件上传
 * @param {Event} e - 文件选择事件
 */
function handleFileUpload(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    
    reader.onload = function(event) {
        const content = event.target.result;
        markdownInput.value = content;
        currentFile = file;
        fileName.textContent = file.name;
        renderMarkdown(content);
    };
    
    reader.readAsText(file, 'UTF-8');
}

/**
 * 处理文本输入变化
 * @param {Event} e - 输入事件
 */
function handleTextInput(e) {
    const content = e.target.value;
    renderMarkdown(content);
}

/**
 * 保存Markdown文件到当前文件
 */
function saveMarkdown() {
    const content = markdownInput.value;
    
    if (currentFile) {
        const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = currentFile.name;
        a.click();
        URL.revokeObjectURL(url);
    } else {
        saveAsMarkdown();
    }
}

/**
 * 另存Markdown文件
 */
function saveAsMarkdown() {
    const content = markdownInput.value;
    const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = currentFile ? currentFile.name : 'document.md';
    a.click();
    URL.revokeObjectURL(url);
}

/**
 * 导出为HTML文件
 */
function exportToHtml() {
    const content = markdownInput.value;
    const htmlContent = marked.parse(content);
    
    const fullHtml = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Markdown 导出</title>
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            max-width: 900px;
            margin: 40px auto;
            padding: 20px;
            line-height: 1.8;
            color: #333;
        }
        h1 {
            font-size: 28px;
            font-weight: 700;
            margin-bottom: 20px;
            padding-bottom: 10px;
            border-bottom: 2px solid #eee;
            color: #2c3e50;
        }
        h2 {
            font-size: 22px;
            font-weight: 600;
            margin: 24px 0 12px;
            color: #34495e;
        }
        h3 {
            font-size: 18px;
            font-weight: 600;
            margin: 20px 0 10px;
            color: #34495e;
        }
        p {
            margin: 12px 0;
        }
        ul, ol {
            margin: 12px 0;
            padding-left: 24px;
        }
        li {
            margin: 6px 0;
        }
        blockquote {
            border-left: 4px solid #667eea;
            padding: 12px 16px;
            margin: 16px 0;
            background: #f8f9fa;
            border-radius: 0 4px 4px 0;
            color: #666;
        }
        code {
            background: #f4f4f4;
            padding: 2px 6px;
            border-radius: 4px;
            font-family: 'Consolas', 'Monaco', monospace;
            font-size: 13px;
            color: #e74c3c;
        }
        pre {
            background: #2d2d2d;
            padding: 16px;
            border-radius: 8px;
            overflow-x: auto;
            margin: 12px 0;
        }
        pre code {
            background: transparent;
            padding: 0;
            color: #ccc;
        }
        a {
            color: #667eea;
            text-decoration: none;
        }
        a:hover {
            text-decoration: underline;
        }
        hr {
            border: none;
            border-top: 1px solid #eee;
            margin: 24px 0;
        }
        table {
            width: 100%;
            border-collapse: collapse;
            margin: 16px 0;
        }
        th, td {
            border: 1px solid #ddd;
            padding: 10px 12px;
            text-align: left;
        }
        th {
            background: #f8f9fa;
            font-weight: 600;
        }
        tr:nth-child(even) {
            background: #fafafa;
        }
        img {
            max-width: 100%;
            border-radius: 8px;
            margin: 12px 0;
        }
    </style>
</head>
<body>
${htmlContent}
</body>
</html>`;

    const blob = new Blob([fullHtml], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const baseName = currentFile ? currentFile.name.replace(/\.(md|markdown)$/i, '') : 'document';
    a.download = `${baseName}.html`;
    a.click();
    URL.revokeObjectURL(url);
}

/**
 * 导出为PDF文件
 */
function exportToPdf() {
    const element = markdownOutput;
    const baseName = currentFile ? currentFile.name.replace(/\.(md|markdown)$/i, '') : 'document';
    
    const opt = {
        margin: [10, 10, 10, 10],
        filename: `${baseName}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };
    
    html2pdf().set(opt).from(element).save();
}

/**
 * 初始化事件监听
 */
function initEventListeners() {
    fileInput.addEventListener('change', handleFileUpload);
    markdownInput.addEventListener('input', handleTextInput);
    saveBtn.addEventListener('click', saveMarkdown);
    saveAsBtn.addEventListener('click', saveAsMarkdown);
    exportHtmlBtn.addEventListener('click', exportToHtml);
    exportPdfBtn.addEventListener('click', exportToPdf);
}

/**
 * 初始化页面
 */
function init() {
    initEventListeners();
    renderMarkdown('');
    
    const defaultContent = `# 欢迎使用 Markdown 阅读器

这是一个支持实时预览的 Markdown 编辑器。

## 功能特性

- 📁 **文件上传**：支持上传 .md 和 .markdown 文件
- ✏️ **实时编辑**：左侧编辑，右侧同步预览
- 💾 **保存功能**：保存到当前文件或另存为新文件
- 🌐 **导出HTML**：将渲染内容导出为HTML文件
- 📄 **导出PDF**：将渲染内容导出为PDF文件
- 📱 **响应式设计**：支持桌面和移动设备

## 使用示例

### 标题

# 一级标题
## 二级标题
### 三级标题

### 列表

- 无序列表项 1
- 无序列表项 2
  - 嵌套列表项
- 无序列表项 3

1. 有序列表项 1
2. 有序列表项 2
3. 有序列表项 3

### 代码

\`\`\`javascript
function hello() {
    console.log('Hello, Markdown!');
}
\`\`\`

### 引用

> 这是一段引用文本。
> 
> Markdown 是一种轻量级标记语言，它允许人们使用易读易写的纯文本格式编写文档。

### 链接和图片

[访问 GitHub](https://github.com)

---

*开始编辑左侧内容，右侧将实时显示渲染结果！*
`;

    markdownInput.value = defaultContent;
    renderMarkdown(defaultContent);
}

document.addEventListener('DOMContentLoaded', init);
