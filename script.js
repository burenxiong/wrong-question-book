// 获取DOM元素
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.querySelector('.sidebar');
const mainContent = document.querySelector('.main-content');
const importBtn = document.getElementById('importBtn');
const parseBtn = document.getElementById('parseBtn');
const practiceBtn = document.getElementById('practiceBtn');
const uploadModal = document.getElementById('uploadModal');
const userInfoModal = document.getElementById('userInfoModal');
const closeModalBtn = document.querySelector('.close-btn');
const fileInput = document.getElementById('fileInput');
const uploadArea = document.querySelector('.upload-area');
const fileList = document.getElementById('fileList');
const userDisplayName = document.getElementById('userDisplayName');
const realNameInput = document.getElementById('realName');
const studentIdInput = document.getElementById('studentId');
const realNameError = document.getElementById('realNameError');
const studentIdError = document.getElementById('studentIdError');
const submitUserInfoBtn = document.getElementById('submitUserInfo');

// 侧边栏切换
if (menuToggle && sidebar) {
    menuToggle.addEventListener('click', () => {
        sidebar.classList.toggle('active');
    });
}

// 点击主内容区域关闭侧边栏（移动端）
if (mainContent && sidebar) {
    mainContent.addEventListener('click', () => {
        if (window.innerWidth <= 768 && sidebar.classList.contains('active')) {
            sidebar.classList.remove('active');
        }
    });
}

// 打开上传模态框
if (importBtn) {
    importBtn.addEventListener('click', () => {
        if (uploadModal) {
            uploadModal.style.display = 'flex';
        }
    });
}

// 关闭上传模态框
if (closeModalBtn) {
    closeModalBtn.addEventListener('click', () => {
        if (uploadModal) {
            uploadModal.style.display = 'none';
        }
    });
}

// 点击模态框外部关闭
if (uploadModal) {
    uploadModal.addEventListener('click', (e) => {
        if (e.target === uploadModal) {
            uploadModal.style.display = 'none';
        }
    });
}

// 模态框底部按钮
const modalFooterButtons = document.querySelectorAll('.modal-footer .btn');
modalFooterButtons.forEach(button => {
    button.addEventListener('click', () => {
        const buttonText = button.textContent?.trim();
        if (buttonText === '取消') {
            if (uploadModal) {
                uploadModal.style.display = 'none';
            }
        } else if (buttonText === '上传') {
            if (!fileInput || fileInput.files.length === 0) {
                showNotification('请先选择要上传的文件', 'error');
                return;
            }
            showNotification('文件上传功能将在后续实现', 'info');
            if (uploadModal) {
                uploadModal.style.display = 'none';
            }
        }
    });
});

// 点击上传区域触发文件选择
if (uploadArea && fileInput) {
    uploadArea.addEventListener('click', () => {
        fileInput.click();
    });
}

// 文件拖放功能
if (uploadArea) {
    ['dragenter', 'dragover', 'dragleave', 'drop', 'dragend'].forEach(eventName => {
        uploadArea.addEventListener(eventName, preventDefaults, false);
    });

    function preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }

    ['dragenter', 'dragover'].forEach(eventName => {
        uploadArea.addEventListener(eventName, () => {
            uploadArea.classList.add('highlight');
        });
    });

    ['dragleave', 'drop', 'dragend'].forEach(eventName => {
        uploadArea.addEventListener(eventName, () => {
            uploadArea.classList.remove('highlight');
        });
    });

    uploadArea.addEventListener('drop', (e) => {
        const dt = e.dataTransfer;
        const files = dt.files;
        handleFiles(files);
    });
}

// 处理选择的文件
if (fileInput) {
    fileInput.addEventListener('change', () => {
        const files = fileInput.files;
        handleFiles(files);
    });
}

// 处理文件函数
function handleFiles(files) {
    if (!files || files.length === 0) return;
    
    if (!fileList) return;
    fileList.innerHTML = '';
    
    const supportedTypes = [
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'application/msword',
        'application/pdf',
        'image/'
    ];
    
    Array.from(files).forEach(file => {
        const isSupported = supportedTypes.some(type => 
            file.type.includes(type)
        ) || file.name.endsWith('.doc') || file.name.endsWith('.docx');
        
        if (!isSupported) {
            showNotification(`不支持的文件类型: ${file.name}`, 'error');
            return;
        }
        
        const fileItem = document.createElement('div');
        fileItem.className = 'file-item';
        
        let fileIcon = '📄';
        if (file.type.includes('image')) {
            fileIcon = '🖼️';
        } else if (file.type.includes('pdf')) {
            fileIcon = '📕';
        } else if (file.name.endsWith('.doc') || file.name.endsWith('.docx')) {
            fileIcon = '📝';
        }
        
        const fileSize = formatFileSize(file.size);
        
        fileItem.innerHTML = `
            <div style="display: flex; align-items: center;">
                <span style="font-size: 1.5rem; margin-right: 10px;">${fileIcon}</span>
                <div>
                    <div style="font-weight: 600;">${file.name}</div>
                    <div style="font-size: 0.8rem; color: #666;">${fileSize}</div>
                </div>
            </div>
            <button class="remove-file" style="background: none; border: none; color: #ff4a4a; cursor: pointer; font-size: 1.2rem;">×</button>
        `;
        
        fileList.appendChild(fileItem);
        
        const removeBtn = fileItem.querySelector('.remove-file');
        removeBtn?.addEventListener('click', () => {
            fileItem.remove();
        });
    });
}

// 格式化文件大小
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// 解析按钮功能
if (parseBtn) {
    parseBtn.addEventListener('click', function() {
        const homeContent = document.getElementById('homeContent');
        const parseInterface = document.getElementById('parseInterface');
        
        if (homeContent) homeContent.style.display = 'none';
        if (parseInterface) parseInterface.style.display = 'block';
        
        if (!fileInput || fileInput.files.length === 0) {
            showNotification('请先选择要解析的文件', 'error');
            return;
        }
        
        const selectedFile = fileInput.files[0];
        parseWordDocument(selectedFile);
    });
}

// 返回首页按钮
const backToHomeBtn = document.getElementById('backToHome');
if (backToHomeBtn) {
    backToHomeBtn.addEventListener('click', function() {
        const parseInterface = document.getElementById('parseInterface');
        const homeContent = document.getElementById('homeContent');
        const practiceInterface = document.getElementById('practiceInterface');
        
        if (parseInterface) parseInterface.style.display = 'none';
        if (practiceInterface) practiceInterface.style.display = 'none';
        if (homeContent) homeContent.style.display = 'block';
    });
}

// 练习模式返回首页按钮
const backToHomeFromPracticeBtn = document.getElementById('backToHomeFromPractice');
if (backToHomeFromPracticeBtn) {
    backToHomeFromPracticeBtn.addEventListener('click', function() {
        const parseInterface = document.getElementById('parseInterface');
        const homeContent = document.getElementById('homeContent');
        const practiceInterface = document.getElementById('practiceInterface');
        
        if (parseInterface) parseInterface.style.display = 'none';
        if (practiceInterface) practiceInterface.style.display = 'none';
        if (homeContent) homeContent.style.display = 'block';
    });
}

// Word文档解析函数
async function parseWordDocument(file) {
    showNotification('正在解析文档...', 'info');
    
    try {
        if (typeof mammoth === 'undefined') {
            throw new Error('Word文档解析功能需要加载mammoth库');
        }
        
        const arrayBuffer = await readFileAsArrayBuffer(file);
        
        // 使用mammoth提取文档内容和图片
        const result = await mammoth.convertToHtml({arrayBuffer: arrayBuffer});
        
        // 处理HTML内容，提取文本和图片
        const structuredData = processDocumentStructure(result.value);
        renderParsedResult(structuredData);
        
        // 存储解析后的数据
        currentParsedData = structuredData;
        
        showNotification('文档解析成功', 'success');
        return structuredData;
    } catch (error) {
        console.error('解析失败:', error);
        showNotification(`解析失败: ${error.message}`, 'error');
        throw error;
    }
}

// 读取文件为ArrayBuffer
function readFileAsArrayBuffer(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target.result);
        reader.onerror = (e) => reject(new Error('文件读取失败'));
        reader.readAsArrayBuffer(file);
    });
}

// 文档结构处理函数 - 增强版，支持图片提取和题目分类
function processDocumentStructure(htmlContent) {
    const questions = [];
    let currentQuestion = null;
    
    // 创建临时div来解析HTML
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = htmlContent;
    
    // 提取所有段落和图片
    const elements = tempDiv.querySelectorAll('p, img, h1, h2, h3, h4, h5, h6');
    
    elements.forEach(element => {
        const text = element.textContent || element.alt || '';
        
        // 匹配题目编号：支持"1."、"1、"、"1-1"、"1-1."等格式
        const questionMatch = text.match(/^(\d+(?:-\d+)?)[\.、]/);
        
        if (questionMatch) {
            // 新题目开始
            if (currentQuestion) questions.push(currentQuestion);
            
            const questionNumber = questionMatch[1];
            const isSubQuestion = questionNumber.includes('-'); // 判断是否为类题加练
            
            currentQuestion = {
                number: questionNumber,
                text: text,
                images: [],
                isSubQuestion: isSubQuestion,
                parentQuestion: isSubQuestion ? questionNumber.split('-')[0] : null
            };
        } else if (element.tagName === 'IMG') {
            // 处理图片
            if (currentQuestion) {
                currentQuestion.images.push({
                    src: element.src,
                    alt: element.alt || '题目配图',
                    hasImage: true
                });
            }
        } else if (text.trim() && currentQuestion) {
            currentQuestion.text += '\n' + text;
        }
    });
    
    if (currentQuestion) questions.push(currentQuestion);
    
    // 重新组织题目结构，将类题加练归类到主题目下
    const organizedQuestions = organizeQuestions(questions);
    
    return {
        questions: organizedQuestions,
        totalQuestions: organizedQuestions.length
    };
}

// 组织题目结构，将类题加练归类到主题目下
function organizeQuestions(questions) {
    const organized = [];
    const mainQuestions = questions.filter(q => !q.isSubQuestion);
    const subQuestions = questions.filter(q => q.isSubQuestion);
    
    mainQuestions.forEach(mainQuestion => {
        // 找到对应的类题加练
        const relatedSubQuestions = subQuestions.filter(sub => sub.parentQuestion === mainQuestion.number);
        
        if (relatedSubQuestions.length > 0) {
            // 如果有类题加练，创建分组
            organized.push({
                ...mainQuestion,
                subQuestions: relatedSubQuestions,
                hasSubQuestions: true
            });
        } else {
            // 如果没有类题加练，直接添加主题目
            organized.push(mainQuestion);
        }
    });
    
    // 添加没有对应主题目但存在的类题加练（以防万一）
    const orphanSubQuestions = subQuestions.filter(sub => 
        !mainQuestions.some(main => main.number === sub.parentQuestion)
    );
    organized.push(...orphanSubQuestions);
    
    return organized;
}

// 渲染解析结果 - 增强版，支持图片显示和题目分类
function renderParsedResult(data) {
    const resultContainer = document.getElementById('questionsContainer');
    if (!resultContainer) return;
    
    resultContainer.innerHTML = '';
    
    data.questions.forEach(question => {
        const questionElement = document.createElement('div');
        questionElement.className = 'question-item';
        
        // 构建题目标题
        let titleHTML = `<h4>题目 ${question.number}</h4>`;
        if (question.hasSubQuestions) {
            titleHTML = `<h4>题目 ${question.number} (包含类题加练)</h4>`;
        }
        
        const formattedText = question.text.replace(/\n/g, '<br>');
        
        // 构建图片HTML
        let imagesHTML = '';
        if (question.images && question.images.length > 0) {
            imagesHTML = question.images.map(img => 
                `<div class="question-image">
                    <img src="${img.src}" alt="${img.alt}" style="max-width: 100%; height: auto; border: 1px solid #ddd; border-radius: 4px; margin: 10px 0;">
                    <div style="font-size: 0.8rem; color: #666;">${img.alt}</div>
                </div>`
            ).join('');
        }
        
        // 构建类题加练HTML
        let subQuestionsHTML = '';
        if (question.hasSubQuestions && question.subQuestions) {
            subQuestionsHTML = question.subQuestions.map(sub => {
                const subFormattedText = sub.text.replace(/\n/g, '<br>');
                let subImagesHTML = '';
                if (sub.images && sub.images.length > 0) {
                    subImagesHTML = sub.images.map(img => 
                        `<div class="question-image">
                            <img src="${img.src}" alt="${img.alt}" style="max-width: 100%; height: auto; border: 1px solid #ddd; border-radius: 4px; margin: 10px 0;">
                            <div style="font-size: 0.8rem; color: #666;">${img.alt}</div>
                        </div>`
                    ).join('');
                }
                
                return `
                    <div class="sub-question" style="margin-left: 20px; border-left: 2px solid #007bff; padding-left: 15px; margin-top: 10px;">
                        <h5>类题加练 ${sub.number}</h5>
                        <div class="question-text">${subFormattedText}</div>
                        ${subImagesHTML}
                    </div>
                `;
            }).join('');
        }
        
        questionElement.innerHTML = `
            ${titleHTML}
            <div class="question-text">${formattedText}</div>
            ${imagesHTML}
            ${subQuestionsHTML}
        `;
        resultContainer.appendChild(questionElement);
    });
}

// 增强的通知函数
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    notification.style.position = 'fixed';
    notification.style.bottom = '20px';
    notification.style.left = '50%';
    notification.style.transform = 'translateX(-50%)';
    notification.style.padding = '10px 20px';
    notification.style.borderRadius = '5px';
    notification.style.zIndex = '1000';
    notification.style.opacity = '0';
    notification.style.transition = 'opacity 0.3s ease';
    
    const colors = {
        info: '#3498db',
        success: '#2ecc71',
        error: '#e74c3c'
    };
    notification.style.backgroundColor = colors[type] || colors.info;
    notification.style.color = 'white';
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.opacity = '1';
    }, 10);
    
    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// 全局变量存储解析后的题目数据
let currentParsedData = null;

// 练习模式全局变量
let currentPracticeQuestions = [];
let currentQuestionIndex = 0;
let practiceStats = {
    totalAnswered: 0,
    correctAnswers: 0,
    currentStreak: 0,
    maxStreak: 0
};

// 用户朗读全局变量
let readingTimer = null;
let readingStartTime = null;
let readingDuration = 0;
let isReadingActive = false;
const minReadingTime = 10; // 最低朗读时间10秒

// 保存按钮功能（文档解析界面）
const saveBtn = document.getElementById('saveBtn');
if (saveBtn) {
    saveBtn.addEventListener('click', () => {
        if (!currentParsedData || currentParsedData.questions.length === 0) {
            showNotification('请先解析文档再保存', 'error');
            return;
        }
        
        // 将题目存储到本地存储中
        saveQuestionsToStorage(currentParsedData);
        showNotification('题目已成功保存到题库', 'success');
    });
}



if (practiceBtn) {
    practiceBtn.addEventListener('click', () => {
        const questions = getQuestionsFromStorage();
        if (questions.length === 0) {
            showNotification('题库中没有题目，请先保存题目', 'error');
            return;
        }
        
        // 切换到练习模式界面
        startPracticeMode(questions);
    });
}

// 将题目保存到本地存储
function saveQuestionsToStorage(data) {
    const questionsToSave = [];
    
    data.questions.forEach(question => {
        // 分离题干和答案解析
        const separatedQuestion = separateQuestionAndAnswer(question.text);
        
        const questionData = {
            id: generateQuestionId(),
            number: question.number,
            stem: separatedQuestion.stem, // 题干
            answer: separatedQuestion.answer, // 答案
            explanation: separatedQuestion.explanation, // 解析
            images: question.images || [],
            hasSubQuestions: question.hasSubQuestions || false,
            subQuestions: question.subQuestions || [],
            createdAt: new Date().toISOString()
        };
        
        questionsToSave.push(questionData);
        
        // 如果有子题目，也保存
        if (question.hasSubQuestions && question.subQuestions) {
            question.subQuestions.forEach(subQuestion => {
                const separatedSubQuestion = separateQuestionAndAnswer(subQuestion.text);
                
                const subQuestionData = {
                    id: generateQuestionId(),
                    number: subQuestion.number,
                    stem: separatedSubQuestion.stem,
                    answer: separatedSubQuestion.answer,
                    explanation: separatedSubQuestion.explanation,
                    images: subQuestion.images || [],
                    parentQuestionId: questionData.id,
                    isSubQuestion: true,
                    createdAt: new Date().toISOString()
                };
                
                questionsToSave.push(subQuestionData);
            });
        }
    });
    
    // 保存到本地存储
    localStorage.setItem('questionBank', JSON.stringify(questionsToSave));
}

// 从题目文本中分离题干、答案和解析
function separateQuestionAndAnswer(text) {
    const lines = text.split('\n').filter(line => line.trim());
    
    let stem = ''; // 题干
    let answer = ''; // 答案
    let explanation = ''; // 解析
    
    let currentSection = 'stem'; // stem, answer, explanation
    
    lines.forEach(line => {
        const trimmedLine = line.trim();
        
        if (trimmedLine.includes('答案：') || trimmedLine.includes('答案:')) {
            currentSection = 'answer';
            answer += trimmedLine.replace(/答案[：:]\s*/, '') + '\n';
        } else if (trimmedLine.includes('解析：') || trimmedLine.includes('解析:') || 
                  trimmedLine.includes('分析：') || trimmedLine.includes('分析:')) {
            currentSection = 'explanation';
            explanation += trimmedLine.replace(/(解析|分析)[：:]\s*/, '') + '\n';
        } else {
            if (currentSection === 'stem') {
                stem += line + '\n';
            } else if (currentSection === 'answer') {
                answer += line + '\n';
            } else if (currentSection === 'explanation') {
                explanation += line + '\n';
            }
        }
    });
    
    // 如果没有找到明确的答案和解析部分，尝试智能分离
    if (!answer.trim() && !explanation.trim()) {
        // 简单的分离逻辑：最后几行可能是答案和解析
        const allLines = lines;
        if (allLines.length > 2) {
            stem = allLines.slice(0, -2).join('\n');
            answer = allLines[allLines.length - 2] || '';
            explanation = allLines[allLines.length - 1] || '';
        } else {
            stem = text;
        }
    }
    
    return {
        stem: stem.trim(),
        answer: answer.trim(),
        explanation: explanation.trim()
    };
}

// 生成唯一的题目ID
function generateQuestionId() {
    return 'q_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

// 从本地存储获取题目
function getQuestionsFromStorage() {
    const stored = localStorage.getItem('questionBank');
    return stored ? JSON.parse(stored) : [];
}

// 开始练习模式
function startPracticeMode(questions) {
    const homeContent = document.getElementById('homeContent');
    const parseInterface = document.getElementById('parseInterface');
    const practiceInterface = document.getElementById('practiceInterface');
    
    if (homeContent) homeContent.style.display = 'none';
    if (parseInterface) parseInterface.style.display = 'none';
    if (practiceInterface) practiceInterface.style.display = 'block';
    
    // 重置练习统计
    resetPracticeStats();
    currentPracticeQuestions = questions.filter(q => !q.isSubQuestion);
    currentQuestionIndex = 0;
    
    // 显示练习界面
    renderPracticeInterface(currentPracticeQuestions);
}

// 渲染练习界面
function renderPracticeInterface(questions) {
    const practiceContainer = document.getElementById('practiceContainer');
    if (!practiceContainer) return;
    
    practiceContainer.innerHTML = '';
    
    // 只显示主题目（非子题目）
    const mainQuestions = questions.filter(q => !q.isSubQuestion);
    
    if (mainQuestions.length === 0) {
        practiceContainer.innerHTML = '<p>题库中没有可练习的题目</p>';
        return;
    }
    
    // 创建题目列表
    const questionList = document.createElement('div');
    questionList.className = 'question-list';
    
    mainQuestions.forEach((question, index) => {
        const questionItem = document.createElement('div');
        questionItem.className = 'practice-question-item';
        questionItem.innerHTML = `
            <div class="question-header">
                <h4>题目 ${question.number}</h4>
                <button class="btn btn-primary start-practice-btn" data-question-id="${question.id}">
                    开始练习
                </button>
            </div>
            <div class="question-stem-preview">
                ${question.stem.substring(0, 100)}${question.stem.length > 100 ? '...' : ''}
            </div>
        `;
        questionList.appendChild(questionItem);
    });
    
    practiceContainer.appendChild(questionList);
    
    // 添加开始练习按钮的事件监听
    const startButtons = practiceContainer.querySelectorAll('.start-practice-btn');
    startButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const questionId = e.target.getAttribute('data-question-id');
            const question = questions.find(q => q.id === questionId);
            if (question) {
                showPracticeQuestion(question, questions);
            }
        });
    });
}

// 显示单个题目的练习界面
function showPracticeQuestion(question, allQuestions) {
    const practiceContainer = document.getElementById('practiceContainer');
    if (!practiceContainer) return;
    
    // 构建图片HTML
    let imagesHTML = '';
    if (question.images && question.images.length > 0) {
        imagesHTML = question.images.map(img => 
            `<div class="question-image">
                <img src="${img.src}" alt="${img.alt}" style="max-width: 100%; height: auto; border: 1px solid #ddd; border-radius: 4px; margin: 10px 0;">
            </div>`
        ).join('');
    }
    
    // 构建选项（简单实现，实际可以根据题目类型生成）
    const optionsHTML = `
        <div class="practice-options">
            <label><input type="radio" name="answer" value="A"> A</label>
            <label><input type="radio" name="answer" value="B"> B</label>
            <label><input type="radio" name="answer" value="C"> C</label>
            <label><input type="radio" name="answer" value="D"> D</label>
        </div>
    `;
    
    practiceContainer.innerHTML = `
        <div class="practice-question">
            <div class="practice-header">
                <button class="btn btn-secondary back-to-list-btn">返回题目列表</button>
                <h3>题目 ${question.number}</h3>
            </div>
            <div class="practice-stats">
                <div class="stat-item">
                    <span class="stat-label">正确率:</span>
                    <span class="stat-value">${getAccuracyPercentage()}%</span>
                </div>
                <div class="stat-item">
                    <span class="stat-label">连续正确:</span>
                    <span class="stat-value">${practiceStats.currentStreak}</span>
                </div>
                <div class="stat-item">
                    <span class="stat-label">进度:</span>
                    <span class="stat-value">${currentQuestionIndex + 1}/${currentPracticeQuestions.length}</span>
                </div>
            </div>
            <div class="question-stem">
                <div class="stem-content">${question.stem.replace(/\n/g, '<br>')}</div>
                ${imagesHTML}
            </div>
            ${optionsHTML}
            <div class="practice-actions">
                <button class="btn btn-primary submit-answer-btn">提交答案</button>
                <button class="btn btn-secondary next-question-btn" style="display: none; opacity: 0.5;" disabled>下一题</button>
            </div>
            <div class="answer-feedback" style="display: none;">
                <div class="feedback-correct" style="display: none;">
                    <i class="fas fa-check-circle" style="color: #2ecc71;"></i>
                    <span>回答正确！</span>
                </div>
                <div class="feedback-incorrect" style="display: none;">
                    <i class="fas fa-times-circle" style="color: #e74c3c;"></i>
                    <span>回答错误</span>
                </div>
            </div>
            <div class="answer-explanation" style="display: none;">
                <div class="answer-section">
                    <h4>答案：${question.answer || '暂无答案'}</h4>
                </div>
                <div class="explanation-section">
                    <h4>解析：</h4>
                    <div>${question.explanation || '暂无解析'}</div>
                </div>
            </div>
        </div>
    `;
    
    // 添加事件监听
    const backButton = practiceContainer.querySelector('.back-to-list-btn');
    const submitButton = practiceContainer.querySelector('.submit-answer-btn');
    const nextButton = practiceContainer.querySelector('.next-question-btn');
    
    backButton.addEventListener('click', () => {
        renderPracticeInterface(allQuestions);
    });
    
    nextButton.addEventListener('click', () => {
        loadNextQuestion();
    });
    
    submitButton.addEventListener('click', () => {
        handleAnswerSubmission(question);
    });
}

// 用户信息处理
function checkUserInfo() {
    const userName = localStorage.getItem('userName');
    const studentId = localStorage.getItem('studentId');
    
    if (!userName || !studentId) {
        if (userInfoModal) userInfoModal.style.display = 'flex';
    } else {
        if (userDisplayName) userDisplayName.textContent = userName;
    }
}

// 验证用户输入
function validateUserInfo() {
    let isValid = true;
    
    if (!realNameInput?.value.trim()) {
        realNameError.textContent = '请输入您的真实姓名';
        isValid = false;
    } else {
        realNameError.textContent = '';
    }
    
    if (!studentIdInput?.value.trim()) {
        studentIdError.textContent = '请输入您的学号';
        isValid = false;
    } else {
        studentIdError.textContent = '';
    }
    
    return isValid;
}

// 提交用户信息
if (submitUserInfoBtn) {
    submitUserInfoBtn.addEventListener('click', () => {
        if (validateUserInfo()) {
            localStorage.setItem('userName', realNameInput.value.trim());
            localStorage.setItem('studentId', studentIdInput.value.trim());
            if (userDisplayName) userDisplayName.textContent = realNameInput.value.trim();
            if (userInfoModal) userInfoModal.style.display = 'none';
            showNotification(`欢迎您，${realNameInput.value.trim()}！`);
        }
    });
}

// 全局错误处理
window.addEventListener('error', (event) => {
    console.error('全局错误:', event.error);
    showNotification('应用出现错误，请刷新页面重试', 'error');
});

// 页面加载完成后的初始化
document.addEventListener('DOMContentLoaded', () => {
    console.log('页面加载完成，开始初始化...');
    
    // 检查用户信息
    checkUserInfo();
    
    // 卡片动画
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 100 * index);
    });
    
    // 检测是否为移动设备
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    
    if (isMobile) {
        const allButtons = document.querySelectorAll('.btn');
        allButtons.forEach(button => {
            button.addEventListener('touchstart', () => {
                button.style.transform = 'scale(0.95)';
            });
            
            button.addEventListener('touchend', () => {
                button.style.transform = '';
            });
        });
    }
    
    console.log('✅ 初始化完成');
});

// ==================== 答题系统增强功能 ====================

// 处理答案提交
function handleAnswerSubmission(question) {
    const practiceContainer = document.getElementById('practiceContainer');
    const selectedAnswer = practiceContainer.querySelector('input[name="answer"]:checked');
    
    if (!selectedAnswer) {
        showNotification('请先选择答案', 'error');
        return;
    }
    
    const userAnswer = selectedAnswer.value;
    const correctAnswer = extractCorrectAnswer(question.answer);
    const isCorrect = checkAnswer(userAnswer, correctAnswer);
    
    // 更新统计信息
    practiceStats.totalAnswered++;
    if (isCorrect) {
        practiceStats.correctAnswers++;
        practiceStats.currentStreak++;
        if (practiceStats.currentStreak > practiceStats.maxStreak) {
            practiceStats.maxStreak = practiceStats.currentStreak;
        }
    } else {
        practiceStats.currentStreak = 0;
    }
    
    // 显示反馈
    showAnswerFeedback(isCorrect);
    
    // 显示答案和解析
    const answerSection = practiceContainer.querySelector('.answer-explanation');
    const feedbackSection = practiceContainer.querySelector('.answer-feedback');
    answerSection.style.display = 'block';
    feedbackSection.style.display = 'block';
    
    // 禁用选项和提交按钮
    const options = practiceContainer.querySelectorAll('input[name="answer"]');
    options.forEach(option => {
        option.disabled = true;
    });
    
    const submitButton = practiceContainer.querySelector('.submit-answer-btn');
    submitButton.disabled = true;
    submitButton.style.display = 'none';
    
    // 初始隐藏下一题按钮，等待朗读完成
    const nextButton = practiceContainer.querySelector('.next-question-btn');
    nextButton.style.display = 'none';
    nextButton.disabled = true;
    
    // 显示用户朗读界面
    showUserReadingInterface(question);
    
    // 高亮显示用户选择的答案
    if (selectedAnswer) {
        const label = selectedAnswer.parentElement;
        label.style.backgroundColor = isCorrect ? '#d4edda' : '#f8d7da';
        label.style.border = '2px solid ' + (isCorrect ? '#28a745' : '#dc3545');
        label.style.borderRadius = '4px';
        label.style.padding = '5px';
    }
}

// 显示答案反馈
function showAnswerFeedback(isCorrect) {
    const practiceContainer = document.getElementById('practiceContainer');
    const correctFeedback = practiceContainer.querySelector('.feedback-correct');
    const incorrectFeedback = practiceContainer.querySelector('.feedback-incorrect');
    
    if (isCorrect) {
        correctFeedback.style.display = 'flex';
        incorrectFeedback.style.display = 'none';
        showNotification('回答正确！', 'success');
    } else {
        correctFeedback.style.display = 'none';
        incorrectFeedback.style.display = 'flex';
        showNotification('回答错误，请查看解析', 'error');
    }
}

// 提取正确答案（从答案文本中提取A/B/C/D）
function extractCorrectAnswer(answerText) {
    if (!answerText) return '';
    
    // 简单的提取逻辑：查找A、B、C、D等选项
    const match = answerText.match(/[A-D]/);
    return match ? match[0] : '';
}

// 检查答案是否正确
function checkAnswer(userAnswer, correctAnswer) {
    return userAnswer === correctAnswer;
}

// 显示用户朗读界面
function showUserReadingInterface(question) {
    const practiceContainer = document.getElementById('practiceContainer');
    if (!practiceContainer) return;
    
    // 创建用户朗读状态区域
    const readingStatus = document.createElement('div');
    readingStatus.className = 'user-reading-status';
    readingStatus.innerHTML = `
        <div class="reading-controls">
            <button class="btn btn-primary start-reading-btn">
                <i class="fas fa-play-circle"></i> 开始朗读
            </button>
            <button class="btn btn-secondary stop-reading-btn" disabled>
                <i class="fas fa-stop-circle"></i> 结束朗读
            </button>
        </div>
        <div class="reading-timer" style="display: none;">
            已朗读: <span class="reading-time">0</span>秒
        </div>
        <div class="reading-completion">
            <button class="btn btn-success reading-complete-btn" disabled>
                <i class="fas fa-check-circle"></i> 提交朗读
            </button>
        </div>
    `;
    
    // 插入到答案解析区域之前
    const answerSection = practiceContainer.querySelector('.answer-explanation');
    if (answerSection) {
        answerSection.parentNode.insertBefore(readingStatus, answerSection);
        
        // 添加事件监听
        const startBtn = readingStatus.querySelector('.start-reading-btn');
        const stopBtn = readingStatus.querySelector('.stop-reading-btn');
        const completeBtn = readingStatus.querySelector('.reading-complete-btn');
        const timerElement = readingStatus.querySelector('.reading-timer');
        const timeDisplay = readingStatus.querySelector('.reading-time');
        const progressBar = readingStatus.querySelector('.reading-progress-bar');
        
        if (startBtn) {
            startBtn.addEventListener('click', () => {
                startUserReading(timerElement, timeDisplay, progressBar, startBtn, stopBtn);
            });
        }
        
        if (stopBtn) {
            stopBtn.addEventListener('click', () => {
                stopUserReading(timerElement, progressBar, startBtn, stopBtn, completeBtn);
            });
        }
        
        if (completeBtn) {
            completeBtn.addEventListener('click', () => {
                completeUserReading(readingStatus);
            });
        }
    }
}

// 开始用户朗读
function startUserReading(timerElement, timeDisplay, progressBar, startBtn, stopBtn) {
    if (isReadingActive) return;
    
    isReadingActive = true;
    readingStartTime = Date.now();
    readingDuration = 0;
    
    // 更新按钮状态
    startBtn.disabled = true;
    stopBtn.disabled = false;
    
    // 显示计时器
    timerElement.style.display = 'block';
    
    // 开始计时器
    readingTimer = setInterval(() => {
        readingDuration = Math.floor((Date.now() - readingStartTime) / 1000);
        timeDisplay.textContent = readingDuration;
        
        // 检查是否达到最低朗读时间
        if (readingDuration >= minReadingTime) {
            // 达到最低时间，可以结束朗读
            stopBtn.disabled = false;
        }
    }, 1000);
    
    showNotification('朗读已开始，请大声朗读解析内容', 'info');
}

// 停止用户朗读
function stopUserReading(timerElement, progressBar, startBtn, stopBtn, completeBtn) {
    if (!isReadingActive) return;
    
    clearInterval(readingTimer);
    isReadingActive = false;
    
    // 更新按钮状态
    startBtn.disabled = false;
    stopBtn.disabled = true;
    
    // 检查是否达到最低朗读时间
    if (readingDuration >= minReadingTime) {
        // 达到最低时间，允许提交
        completeBtn.disabled = false;
        showNotification('朗读完成，可以提交了', 'success');
    } else {
        // 未达到最低时间
        showNotification('请认真朗读', 'error');
    }
}

// 完成用户朗读
function completeUserReading(readingStatus) {
    if (readingDuration < minReadingTime) {
        showNotification('朗读时间未达到要求，请继续朗读', 'error');
        return;
    }
    
    // 移除朗读状态区域
    readingStatus.remove();
    
    // 解锁下一题
    unlockNextQuestion();
    
    showNotification('朗读提交成功', 'success');
}

// 解锁下一题功能
function unlockNextQuestion() {
    const practiceContainer = document.getElementById('practiceContainer');
    const nextButton = practiceContainer.querySelector('.next-question-btn');
    
    if (nextButton) {
        nextButton.style.display = 'inline-block';
        nextButton.disabled = false;
        nextButton.style.opacity = '1';
    }
}

// 加载下一题
function loadNextQuestion() {
    // 停止当前的用户朗读计时
    if (readingTimer) {
        clearInterval(readingTimer);
        isReadingActive = false;
    }
    
    currentQuestionIndex++;
    
    if (currentQuestionIndex < currentPracticeQuestions.length) {
        const nextQuestion = currentPracticeQuestions[currentQuestionIndex];
        showPracticeQuestion(nextQuestion, currentPracticeQuestions);
    } else {
        // 所有题目已完成
        showPracticeCompletion();
    }
}

// 显示练习完成界面
function showPracticeCompletion() {
    const practiceContainer = document.getElementById('practiceContainer');
    const accuracy = getAccuracyPercentage();
    const userName = localStorage.getItem('userName') || '学员';
    const studentId = localStorage.getItem('studentId') || '000000';
    const fileName = getCurrentFileName() || '练习文件';
    
    // 生成个人密钥
    const generatePersonalKey = () => {
        const now = new Date();
        const dateStr = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`;
        const dateNum = parseInt(dateStr);
        const studentNum = parseInt(studentId) || 0;
        return (dateNum * studentNum).toString();
    };
    
    const personalKey = generatePersonalKey();
    
    if (accuracy === 100) {
        // 生成奖状
        practiceContainer.innerHTML = `
            <div class="practice-completion">
                <div class="certificate">
                    <div class="personal-key">${personalKey}</div>
                    <div class="certificate-header">
                        <h1>优秀学员奖状</h1>
                    </div>
                    <div class="certificate-body">
                        <div class="certificate-content">
                            <p>兹证明</p>
                            <div class="student-name">${userName}</div>
                            <p>在本次练习中表现优异，准确率达到100%，特发此状，以资鼓励。</p>
                        </div>
                        <div class="certificate-footer">
                            <div class="certificate-date">${new Date().toLocaleDateString('zh-CN')}</div>
                            <div class="certificate-file">${fileName}</div>
                        </div>
                    </div>
                    <div class="certificate-seal">
                        <div class="seal-circle"></div>
                        <div class="seal-text">优秀</div>
                    </div>
                </div>
                <div class="completion-stats">
                    <div class="stat-card">
                        <div class="stat-number">${practiceStats.correctAnswers}</div>
                        <div class="stat-label">正确题数</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-number">${practiceStats.totalAnswered}</div>
                        <div class="stat-label">总题数</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-number">${accuracy}%</div>
                        <div class="stat-label">正确率</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-number">${practiceStats.maxStreak}</div>
                        <div class="stat-label">最高连对</div>
                    </div>
                </div>
                <div class="completion-actions">
                    <button class="btn btn-primary restart-practice-btn">重新开始练习</button>
                    <button class="btn btn-secondary back-to-list-btn">返回题目列表</button>
                </div>
            </div>
        `;
    } else {
        // 未通过提示
        practiceContainer.innerHTML = `
            <div class="practice-completion">
                <div class="failure-notice">
                    <div class="failure-icon">
                        <i class="fas fa-times-circle" style="font-size: 4rem; color: #e74c3c;"></i>
                    </div>
                    <h2>很遗憾未通过！</h2>
                    <p>准确率 ${accuracy}%，未达到100%的要求，请继续努力。</p>
                </div>
                <div class="completion-stats">
                    <div class="stat-card">
                        <div class="stat-number">${practiceStats.correctAnswers}</div>
                        <div class="stat-label">正确题数</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-number">${practiceStats.totalAnswered}</div>
                        <div class="stat-label">总题数</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-number">${accuracy}%</div>
                        <div class="stat-label">正确率</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-number">${practiceStats.maxStreak}</div>
                        <div class="stat-label">最高连对</div>
                    </div>
                </div>
                <div class="completion-actions">
                    <button class="btn btn-primary restart-practice-btn">再来一次</button>
                    <button class="btn btn-secondary back-to-list-btn">返回题目列表</button>
                </div>
            </div>
        `;
    }
    
    // 添加事件监听
    const restartButton = practiceContainer.querySelector('.restart-practice-btn');
    const backButton = practiceContainer.querySelector('.back-to-list-btn');
    
    restartButton.addEventListener('click', () => {
        currentQuestionIndex = 0;
        resetPracticeStats();
        showPracticeQuestion(currentPracticeQuestions[0], currentPracticeQuestions);
    });
    
    backButton.addEventListener('click', () => {
        renderPracticeInterface(currentPracticeQuestions);
    });
}

// 获取正确率百分比
function getAccuracyPercentage() {
    if (practiceStats.totalAnswered === 0) return 0;
    return Math.round((practiceStats.correctAnswers / practiceStats.totalAnswered) * 100);
}

// 重置练习统计
function resetPracticeStats() {
    practiceStats.totalAnswered = 0;
    practiceStats.correctAnswers = 0;
    practiceStats.currentStreak = 0;
    practiceStats.maxStreak = 0;
}

// 获取当前文件名
function getCurrentFileName() {
    const fileInput = document.getElementById('fileInput');
    if (fileInput && fileInput.files.length > 0) {
        return fileInput.files[0].name;
    }
    return '练习文件';
}

// 检查浏览器是否支持语音合成
function checkSpeechSynthesisSupport() {
    if (!('speechSynthesis' in window)) {
        console.warn('浏览器不支持语音合成功能');
        return false;
    }
    return true;
}

// 页面加载时检查语音合成支持
document.addEventListener('DOMContentLoaded', function() {
    if (!checkSpeechSynthesisSupport()) {
        console.log('语音朗读功能不可用');
    }
});