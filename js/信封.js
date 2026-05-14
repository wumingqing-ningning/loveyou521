 let heart = document.querySelector('.heart')
let card = document.querySelector('.card')
let box = document.querySelector('#box')
// === 图片插入配置表 ===
// 顺序很重要：对应文章中出现的第1个、第2个、第3个波浪号(~)
/*const imgList = [
    // 回忆1：单张图模式 (type: 'single')
    { 
        type: 'single', 
        src: '../"相应文件夹"/"相应照片".png',
    },
        type: 'double', 
        src1: '../"相应文件夹"/"相应照片".png', 
        src2: '../"相应文件夹"/"相应照片".png' 
    },
    // ...以此类推，你想插多少次就在这里加多少个对象
];*/
// 定义一个计数器，记录当前用到第几组图片了
let imgIndex = 0;

heart.addEventListener('click', function () {
    // 1. 音乐切换逻辑
    let birthdayMusic = document.getElementById("bgm");
    if (birthdayMusic) {
        birthdayMusic.pause();
        birthdayMusic.remove();
    }

    let letterMusic = document.createElement("audio");
    letterMusic.setAttribute("src", "../music/music.mp3");
    letterMusic.setAttribute("autoplay", "autoplay");
    letterMusic.setAttribute("loop", "loop");
    // 【修改点 1】给新音乐添加一个固定ID，方便后面获取播放进度
    letterMusic.id = "letter-bgm"; 
    document.body.appendChild(letterMusic);

    // 2. 翻盖动画
    card.classList.add('open');

    // 3. 延时等待跳转
    setTimeout(() => {
        card.style.opacity = '0';
        box.style.zIndex = '50';
        box.style.opacity = '1'; 

        // --- 打字机逻辑 ---
        let i = 0
        let str = 'TO：陶静如：<'+
        '认识你之后，我才慢慢明白，原来心动是藏不住的。和你聊天的每一刻、看见你的每一次瞬间，都会让我忍不住偷偷开心。我开始下意识留意你的情绪，在意你的喜怒哀乐，总想把所有温柔和耐心，都留给你一个人。<'+
         /*  '^——滕德远<<'+ */
        '亲爱的，也许我词不达意，但我很开心遇见你。遇见你是我最幸运的事，因为你总让我笑，总让我开心，我也常常因为有你而感到幸福。很多时候我觉得你的陪伴就像救命的解药，总之，有你真的很好，不能再好。<'+
        /* '^——叶然<<'+ */
        /* '我不求你学业事业双丰收，只愿你一直开心快乐，平安健康；不求你万众瞩目，只愿你自在欢喜，被人真心以待。愿所有美好都如期而至，所有温柔都为你停留。<'+ */
       /*   '^——蔡洪章<<'+    */   
        /* '新的一岁，愿你想要的都拥有，未完成的都实现，所行皆坦途，所遇皆温暖。<'+
        '生日快乐，曼玉姐姐，我永远都在。<'+ */
       /*  '^农历二月十六 <'+ */
        '^你的源源';
        //let strp = '<p>'
        let strp = '<p style="text-indent: 0;">'

        function print() {
            if (str[i] == '<') {
                // 遇到 < 符号：结束当前段落，开始新段落
                document.getElementById("box").innerHTML = strp + "</p><p>" + (i < str.length - 1 ? '|' : ''); 
                strp += "</p><p>";
            } 
            else if (str[i] == '^') {
                // 【新增逻辑】遇到 ^ 符号：结束当前段，开始一个“右对齐”的段落
                // 这里的 class="right-align" 对应我们在 CSS 里加的样式
                let rightHtml = '</p><p class="right-align">';
                document.getElementById("box").innerHTML = strp + rightHtml + (i < str.length - 1 ? '|' : '');
                strp += rightHtml;
            }

            // ================== 【修改重点】通用图片插入逻辑 ==================
            else if (str[i] == '~') {
                // 1. 获取当前应该显示的图片配置
                let currentConfig = imgList[imgIndex]; 
                
                let imgHtml = '';
                
                // 2. 判断是否存在配置（防止忘记写配置导致报错）
                if (currentConfig) {
                    if (currentConfig.type === 'single') {
                        // --- 单图模式 ---
                        imgHtml = `</p><div class="inserted-img-box">
                                    <img src="${currentConfig.src}" class="inserted-img">
                                   </div><p>`;
                    } else if (currentConfig.type === 'double') {
                        // --- 双图模式 ---
                        imgHtml = `</p><div class="double-img-box">
                                    <img src="${currentConfig.src1}" class="double-img-item">
                                    <img src="${currentConfig.src2}" class="double-img-item">
                                   </div><p>`;
                    }
                    // 计数器加1，下次遇到 ~ 就用数组里的下一个配置
                    imgIndex++;
                }

                document.getElementById("box").innerHTML = strp + imgHtml + (i < str.length - 1 ? '|' : '');
                strp += imgHtml;
            }
            // ================== 【修改结束】 ==================

            else {
                // 普通文字
                strp += str[i];
                // 注意：这里需要补全标签闭合来防止样式错乱，但在打字过程中浏览器通常能自动容错
                // 为了光标位置正确，我们把光标放在 p 标签内容里面
                document.getElementById("box").innerHTML = strp + (i < str.length - 1 ? '|' : '');
            }
            i++;
        }

        setTimeout(() => {
            let printid = setInterval(() => {
                print();
                if (i == str.length) {
                    clearInterval(printid);
                    // 打字结束，显示按钮
                    showBonusButton();
                }
            }, 80);// 打字速度 
        }, 1500); 

    }, 2200); 
})

// --- 优化后的按钮显示函数 ---
function showBonusButton() {
    let btnContainer = document.createElement("div");
    btnContainer.style.marginTop = "70px"; 
    btnContainer.style.textAlign = "center";
    btnContainer.style.width = "100%";
    btnContainer.style.opacity = "0";
    btnContainer.style.transition = "opacity 2s"; 
    btnContainer.style.flexShrink = "0"; 

    let btn = document.createElement("a");
    // 【修改点 2】去掉 href 属性，改用 JS 点击事件处理跳转
    // btn.href = "贺卡.html"; 
    btn.href = "javascript:void(0);"; // 防止点击后页面跳动
    
    btn.innerText = "✨ 点击彩蛋✨"; 
    
    // === 按钮点击事件：获取时间并跳转 ===
    btn.addEventListener('click', function() {
        // 1. 获取正在播放的音乐元素
        let music = document.getElementById("letter-bgm");
        let currentTime = 0;
        
        // 2. 如果音乐存在，获取当前播放的秒数
        if (music) {
            currentTime = music.currentTime;
        }
        
        // 3. 带着时间参数跳转到贺卡页面
        // 贺卡页面会自动读取 ?audioTime=xxx 并从这个位置开始播放
        window.location.href = "index.html?audioTime=" + currentTime;
    });

    // === 样式区域 (保持你之前满意的样式) ===
    btn.style.display = "inline-block";
    btn.style.padding = "12px 45px"; 
    btn.style.fontSize = "24px"; 
    btn.style.fontWeight = "normal"; 
    btn.style.color = "#fff";
    btn.style.background = "rgba(160, 60, 92, 0.9)"; 
    btn.style.borderRadius = "50px";
    btn.style.textDecoration = "none";
    btn.style.fontFamily = "'HanYiShangWei', cursive";
    btn.style.boxShadow = "0 5px 15px rgba(160, 60, 92, 0.4)";
    btn.style.backdropFilter = "blur(5px)";
    btn.style.border = "1px solid rgba(255,255,255,0.7)"; 
    
    btn.onmouseover = function() { 
        this.style.background = "rgba(180, 70, 105, 1)"; 
        this.style.transform = "scale(1.03) translateY(-2px)";
        this.style.boxShadow = "0 8px 20px rgba(160, 60, 92, 0.6)";
    };
    btn.onmouseout = function() { 
        this.style.background = "rgba(160, 60, 92, 0.9)"; 
        this.style.transform = "scale(1)";
        this.style.boxShadow = "0 5px 15px rgba(160, 60, 92, 0.4)";
    };
    btn.style.transition = "all 0.3s ease-in-out";
    btn.style.letterSpacing = "2px"; 

    btnContainer.appendChild(btn);
    box.appendChild(btnContainer);
    
    box.scrollTo({
        top: box.scrollHeight,
        behavior: 'smooth'
    });

    setTimeout(() => {
        btnContainer.style.opacity = "1";
    }, 100);
}