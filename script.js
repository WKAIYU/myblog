// 初始化博客数据
function initializeBlogPosts() {
    // 检查localStorage中是否已有博客数据
    if (!localStorage.getItem('blogPosts')) {
        const initialPosts = [
            {
                id: 1,
                title: '欢迎来到我的博客',
                content: '# 欢迎来到我的博客\n\n这是我的第一篇博客文章，感谢您的访问！我将在这里分享我的技术心得和生活感悟。\n\n## 博客特色\n\n- 支持Markdown格式\n- 自动分类功能\n- 响应式设计\n\n希望您能在这里找到有价值的内容，也欢迎您与我交流互动。#欢迎#',
                date: '2023-10-01 09:30',
                tags: ['欢迎']
            },
            {
                id: 2,
                title: 'JavaScript闭包详解',
                content: '# JavaScript闭包详解\n\n闭包是JavaScript中一个非常重要的概念。简单来说，闭包是指有权访问另一个函数作用域中变量的函数。\n\n## 闭包的三个特性\n\n1. 函数嵌套函数\n2. 内部函数可以访问外部函数的变量和参数\n3. 变量和参数不会被垃圾回收机制回收\n\n## 示例代码\n\n```javascript\nfunction outerFunction(x) {\n    return function innerFunction(y) {\n        return x + y;\n    };\n}\n\nconst addFive = outerFunction(5);\nconsole.log(addFive(3)); // 输出 8\n```\n\n闭包的应用场景非常广泛，比如创建私有变量、实现函数柯里化、模块化开发等。#JavaScript# #闭包#',
                date: '2023-10-05 14:22',
                tags: ['JavaScript', '闭包']
            },
            {
                id: 3,
                title: '我的旅行日记：云南之旅',
                content: '# 我的旅行日记：云南之旅\n\n上个月我有幸去云南旅行，那里的风景真的太美了！从大理的苍山洱海到丽江的古城，每一处都让人流连忘返。\n\n## 大理\n\n在大理，我们租了一辆电动车环游洱海，沿途的风景美不胜收。\n\n> 蓝天白云下，洱海波光粼粼，远处的苍山云雾缭绕，宛如仙境。\n\n## 丽江\n\n在丽江古城，我们漫步在石板路上，感受着纳西族的文化氛围。\n\n夜晚的古城更是别有一番风味，灯笼高挂，音乐飘扬，让人沉醉其中。#旅行# #云南#',
                date: '2023-10-10 18:45',
                tags: ['旅行', '云南']
            }
        ];
        localStorage.setItem('blogPosts', JSON.stringify(initialPosts));
    }
    
    // 初始化分类数据
    if (!localStorage.getItem('categories')) {
        const initialCategories = {
            '欢迎': [1],
            'JavaScript': [2],
            '闭包': [2],
            '旅行': [3],
            '云南': [3]
        };
        localStorage.setItem('categories', JSON.stringify(initialCategories));
    }
    
    // 初始化操作日志
    if (!localStorage.getItem('blogOperationLogs')) {
        const initialLogs = [
            {
                type: 'add',
                title: '欢迎来到我的博客',
                time: '2023-10-01 09:30'
            },
            {
                type: 'add',
                title: 'JavaScript闭包详解',
                time: '2023-10-05 14:22'
            },
            {
                type: 'add',
                title: '我的旅行日记：云南之旅',
                time: '2023-10-10 18:45'
            }
        ];
        localStorage.setItem('blogOperationLogs', JSON.stringify(initialLogs));
    }
}

// 获取博客数据
function getBlogPosts() {
    return JSON.parse(localStorage.getItem('blogPosts')) || [];
}

// 保存博客数据
function saveBlogPosts(posts) {
    localStorage.setItem('blogPosts', JSON.stringify(posts));
}

// 获取分类数据
function getCategories() {
    return JSON.parse(localStorage.getItem('categories')) || {};
}

// 保存分类数据
function saveCategories(categories) {
    localStorage.setItem('categories', JSON.stringify(categories));
}

// 从内容中提取标签（以#包裹的字符串）
function extractTags(content) {
    const tagRegex = /#([^#\s]+)#/g;
    const tags = [];
    let match;
    while ((match = tagRegex.exec(content)) !== null) {
        tags.push(match[1]);
    }
    return tags;
}

// 更新分类数据
function updateCategories(blogId, tags) {
    const categories = getCategories();
    tags.forEach(tag => {
        if (categories[tag]) {
            if (!categories[tag].includes(blogId)) {
                categories[tag].push(blogId);
            }
        } else {
            categories[tag] = [blogId];
        }
    });
    saveCategories(categories);
}

// 渲染博客列表 (在index.html中使用)
function renderBlogPosts(blogPostsToRender = null) {
    const blogList = document.getElementById('blogList');
    if (!blogList) return;
    
    const blogPosts = blogPostsToRender || getBlogPosts();
    
    blogList.innerHTML = '';
    
    if (blogPosts.length === 0) {
        blogList.innerHTML = '<div class="blog-card"><p>暂无博客文章，点击"发布博客"开始写作吧！</p></div>';
        return;
    }
    
    blogPosts.forEach(post => {
        const blogCard = document.createElement('div');
        blogCard.className = 'blog-card';
        
        // 限制内容长度（去除Markdown标记）
        let plainText = post.content.replace(/#{1,6}\s?/g, '') // 移除标题标记
                                   .replace(/\*{1,2}(.*?)\*{1,2}/g, '$1') // 移除粗体和斜体标记
                                   .replace(/`{1,3}(.*?)`{1,3}/g, '$1') // 移除代码标记
                                   .replace(/!\[.*?\]\(.*?\)/g, '') // 移除图片标记
                                   .replace(/\[(.*?)\]\(.*?\)/g, '$1') // 移除链接标记，保留文本
                                   .replace(/>\s?/g, '') // 移除引用标记
                                   .replace(/#([^#\s]+)#/g, '') // 移除标签标记
                                   .replace(/\n/g, ' '); // 替换换行为空格
        
        const shortContent = plainText.length > 150 ? 
            plainText.substring(0, 150) + '...' : plainText;
        
        // 显示标签
        let tagsHTML = '';
        if (post.tags && post.tags.length > 0) {
            tagsHTML = `<div class="blog-tags">${post.tags.map(tag => `<span class="blog-tag">${tag}</span>`).join('')}</div>`;
        }
        
        blogCard.innerHTML = `
            <h2 class="blog-title">${post.title}</h2>
            <div class="blog-meta">
                <span class="blog-date">${post.date}</span>
            </div>
            <p class="blog-content">${shortContent}</p>
            ${tagsHTML}
            <a href="/myblog/blog-detail.html?id=${post.id}" class="read-more">阅读更多</a>
        `;
        
        blogList.appendChild(blogCard);
    });
}

// 操作日志功能
function getOperationLogs() {
    return JSON.parse(localStorage.getItem('blogOperationLogs')) || [];
}

function saveOperationLogs(logs) {
    localStorage.setItem('blogOperationLogs', JSON.stringify(logs));
}

function addOperationLog(type, title, originalTitle = null) {
    const logs = getOperationLogs();
    let logEntry;
    
    switch (type) {
        case 'add':
            logEntry = {
                type: 'add',
                title: title,
                time: new Date().toLocaleString('zh-CN')
            };
            break;
        case 'edit':
            logEntry = {
                type: 'edit',
                title: title,
                originalTitle: originalTitle,
                time: new Date().toLocaleString('zh-CN')
            };
            break;
        case 'delete':
            logEntry = {
                type: 'delete',
                title: title,
                time: new Date().toLocaleString('zh-CN')
            };
            break;
    }
    
    logs.unshift(logEntry);
    saveOperationLogs(logs);
}


// 页面加载完成后执行相应功能
document.addEventListener('DOMContentLoaded', function() {
    // 初始化博客数据
    initializeBlogPosts();
    
    // 如果是首页，渲染博客列表
    if (window.location.pathname.endsWith('index.html') || window.location.pathname === '/') {
        renderBlogPosts();
    }
    
    // 如果是发布页面，设置表单提交处理
    if (window.location.pathname.endsWith('publish.html')) {
        handleBlogFormSubmit();
    }
});