// Extracted verbatim from test.html inline <script> (P3a).
let test = new PersonalityTest();
let currentAnswer = null;

const t = (key, params = {}) => (typeof i18n !== 'undefined' ? i18n.t(key, params) : key);
const getLang = () => (typeof i18n !== 'undefined' ? i18n.getCurrentLanguage() : 'ja');

// 言語切り替え関数
async function refreshQuestionsForLanguage(lang = null) {
    if (typeof getQuestionsFromCSV === 'function') {
        try {
            const csvQuestions = await getQuestionsFromCSV(lang);
            if (csvQuestions && csvQuestions.length > 0) {
                sharedQuestions = csvQuestions;
                test.questions = csvQuestions;
                test.sortQuestions();
                return csvQuestions;
            }
        } catch (error) {
            console.warn('CSV questions load failed:', error);
        }
    }
    // フォールバック（question id 1～40のみ）
    if (typeof getSharedQuestions === 'function') {
        sharedQuestions = getSharedQuestions();
        sharedQuestions = sharedQuestions.filter(q => q.id >= 1 && q.id <= 40);
    }
    test.questions = sharedQuestions;
    test.sortQuestions();
    return sharedQuestions;
}

function toggleLangDropdown() {
    const dropdown = document.getElementById('langDropdown');
    if (!dropdown) return;
    dropdown.classList.toggle('show');
}

// ドロップダウン外クリックで閉じる
document.addEventListener('click', function(event) {
    const langSwitcher = document.querySelector('.lang-switcher');
    const dropdown = document.getElementById('langDropdown');
    if (!langSwitcher || !dropdown) return;
    if (!langSwitcher.contains(event.target)) {
        dropdown.classList.remove('show');
    }
});

function switchLanguage(lang) {
    i18n.setLanguage(lang);
    const dropdown = document.getElementById('langDropdown');
    if (dropdown) dropdown.classList.remove('show');
}

// リセット関数
function resetTest() {
    const confirmText = t('resetConfirm');
    if (confirm(confirmText)) {
        test.reset();
        currentAnswer = null;
        displayQuestion();
    }
}

// ページコンテンツを更新
function updatePageContent() {
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        const translation = i18n.t(key);
        if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
            element.placeholder = translation;
        } else if (element.tagName === 'BUTTON' && element.classList.contains('lang-btn')) {
            // 言語切り替えボタンの場合はテキストのみ更新（data-lang属性は保持）
            element.textContent = translation;
        } else {
            element.textContent = translation;
        }
    });

    // メタタグを更新（i18n.jsで自動更新されるが、念のため）
    i18n.updateMetaTags();
    
    // 言語ボタンの状態を更新
    i18n.updateLanguageButtons();
    
    // HTMLのlang属性を更新（i18n.jsで既に更新されているが、念のため）
    const language = i18n.getCurrentLanguage();
    document.documentElement.lang = language.replace('_', '-');
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('a[data-i18n="backToTop"],a[data-i18n="backToTopButton"]').forEach(link => {
        link.href = '/' + language + '/';
    });
}

// 言語変更イベントをリッスン
document.addEventListener('languageChanged', function() {
    updatePageContent();
    refreshQuestionsForLanguage().then(() => {
        // 現在の質問を再表示
        if (document.getElementById('questionSection').classList.contains('active')) {
            displayQuestion();
        }
        if (document.getElementById('resultSection').classList.contains('active')) {
            let results;
            try {
                results = test.calculateResults();
            } catch (error) {
                console.error('Result recalculation error:', error);
                return;
            }
            renderResults(results).then(() => renderShareCard(results));
            showSaveOption(results);
        }
    });
});

// 質問を表示
function displayQuestion() {
    const question = test.getCurrentQuestion();
    if (!question) {
        showResults();
        return;
    }

    document.getElementById('questionText').textContent = question.question;
    
    const optionsDiv = document.getElementById('options');
    optionsDiv.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        // 「どちらでもない」の場合は特別なクラスを追加
        if (option.value === 0) {
            btn.classList.add('neutral');
        }
        btn.textContent = option.text;
        btn.onclick = () => selectOption(index, option.value);
        btn.setAttribute('data-value', option.value);
        optionsDiv.appendChild(btn);
    });

    // 進捗を更新
    const progress = test.getProgress();
    document.getElementById('progressText').textContent = i18n.t('questionProgress', {
        current: progress.current,
        total: progress.total
    });
    document.getElementById('progressFill').style.width = `${progress.percentage}%`;

    // 前へボタンの状態
    document.getElementById('btnPrev').disabled = test.currentQuestionIndex === 0;

    // 既に回答済みの場合は選択状態を復元
    const existingAnswer = test.answers.find(a => a.questionId === question.id);
    if (existingAnswer) {
        const optionIndex = question.options.findIndex(o => o.value === existingAnswer.value);
        if (optionIndex !== -1) {
            selectOption(optionIndex, existingAnswer.value, true);
        }
    } else {
        currentAnswer = null;
    }
}

// オプションを選択
function selectOption(index, value, silent = false) {
    currentAnswer = value;
    
    // UIを更新
    const buttons = document.querySelectorAll('.option-btn');
    buttons.forEach((btn, i) => {
        if (i === index) {
            btn.classList.add('selected');
            // 選択時のアニメーション効果
            btn.style.transform = 'scale(0.98)';
            setTimeout(() => {
                btn.style.transform = '';
            }, 150);
        } else {
            btn.classList.remove('selected');
        }
    });

    if (!silent) {
        // 回答を保存
        test.saveAnswer(value);
        
        // 自動で次に進む（最後の質問でない場合）
        // 「どちらでもない」を選んだ場合は少し長めの遅延を設ける
        const delay = value === 0 ? 500 : 300;
        setTimeout(() => {
            if (test.currentQuestionIndex < test.questions.length - 1) {
                test.nextQuestion();
            } else {
                // 最後の質問の場合は結果を表示
                showResults();
            }
        }, delay);
    }
}

// 次の質問へ
PersonalityTest.prototype.nextQuestion = function() {
    // currentAnswerがnullの場合は次に進めない（0は有効な回答）
    if (currentAnswer === null) return;
    
    if (this.currentQuestionIndex < this.questions.length - 1) {
        this.currentQuestionIndex++;
        displayQuestion();
    } else {
        // 最後の質問の場合は結果を表示
        showResults();
    }
};

// 前の質問へ
PersonalityTest.prototype.previousQuestion = function() {
    if (this.currentQuestionIndex > 0) {
        this.currentQuestionIndex--;
        displayQuestion();
    }
};

// 結果の読み解きを描く(assets/js/reading.js)
async function renderResults(results) {
    const lang = getLang();
    await Reading.load(lang).catch(() => Reading.load('en'));
    Reading.render(document.getElementById('results'), {
        answers: test.answers,
        questions: test.questions,
        results,
        lang,
        links: { type: code => `/${lang}/mbti/${code.toLowerCase()}/` }
    });
    document.getElementById('readingNote').textContent = window.READING.ui.note;
    document.getElementById('trademarkNote').textContent = [results.mbti, results.sixteenFactor, results.disc].map(r => r.trademark).join(' ');
}

// 結果を表示
async function showResults() {
    document.getElementById('questionSection').classList.remove('active');
    document.getElementById('resultSection').classList.add('active');

    // SEO: 結果ページにnoindex,followを追加
    let robotsMeta = document.querySelector('meta[name="robots"]');
    if (!robotsMeta) {
        robotsMeta = document.createElement('meta');
        robotsMeta.setAttribute('name', 'robots');
        document.head.appendChild(robotsMeta);
    }
    robotsMeta.setAttribute('content', 'noindex,follow');
    
    let googlebotMeta = document.querySelector('meta[name="googlebot"]');
    if (!googlebotMeta) {
        googlebotMeta = document.createElement('meta');
        googlebotMeta.setAttribute('name', 'googlebot');
        document.head.appendChild(googlebotMeta);
    }
    googlebotMeta.setAttribute('content', 'noindex,follow');
    
    // canonicalを追加
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
        canonicalLink = document.createElement('link');
        canonicalLink.setAttribute('rel', 'canonical');
        document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', 'https://profilecode.codes/test.html');

    let results;
    try {
        results = test.calculateResults();
    } catch (error) {
        console.error('診断結果の計算エラー:', error);
        alert(t('resultsError'));
        return;
    }
    
    // 診断完了イベント
    gtag('event', 'test_completed', {
        'event_category': '診断',
        'event_label': '性格診断',
        'value': 1,
        'total_questions': test.questions.length,
        'answered_questions': test.answers.length
    });
    
    // 結果表示イベント（Profilecode診断）
    gtag('event', 'result_viewed', {
        'event_category': '診断',
        'event_label': 'Profilecode診断',
        'result_type': results.profilecode.career.type,
        'career_type': results.profilecode.career.typeInfo.name,
        'learning_type': results.profilecode.learning.typeInfo.name
    });
    
    // 結果表示イベント（MBTI）
    gtag('event', 'result_viewed', {
        'event_category': '診断',
        'event_label': 'MBTI',
        'mbti_type': results.mbti.type
    });
    
    // 結果表示イベント（16PF）
    gtag('event', 'result_viewed', {
        'event_category': '診断',
        'event_label': '16PF'
    });
    
    // 結果表示イベント（DISC）
    gtag('event', 'result_viewed', {
        'event_category': '診断',
        'event_label': 'DISC',
        'disc_style': results.disc.primaryStyle
    });
    
    await renderResults(results);
    window.scrollTo(0, 0);
    renderShareCard(results);

    // ログイン状態をチェックして保存提案UIを表示
    await showSaveOption(results);
}

// 保存提案UIを表示
async function showSaveOption(results) {
    const saveOptionDiv = document.getElementById('saveOption');
    if (!saveOptionDiv) return;
    
    // ログイン状態をチェック
    const authStatus = await checkAuthStatus();
    
    if (authStatus.isLoggedIn) {
        // ログイン済みの場合、自動保存を試みる
        saveOptionDiv.innerHTML = `
            <div class="save-option-card">
                <p>${t('saveInProgress')}</p>
            </div>
        `;
        
        try {
            const saveResult = await saveDiagnosisResultsToSupabase(
                results,
                test.answers,
                test.questions
            );
            
            if (saveResult.success) {
                saveOptionDiv.innerHTML = `
                    <div class="save-option-card success">
                        <p>${t('saveSuccess')}</p>
                        <button class="skip-btn" onclick="handleLogout()" style="margin-top: 10px;">${t('logout')}</button>
                    </div>
                `;
            } else if (saveResult.code === 'DUPLICATE') {
                saveOptionDiv.innerHTML = `
                    <div class="save-option-card info">
                        <p>${t('saveExists')}</p>
                        <button class="skip-btn" onclick="handleLogout()" style="margin-top: 10px;">${t('logout')}</button>
                    </div>
                `;
            } else {
                const saveErrorMessage = saveResult.error ? `: ${saveResult.error}` : '';
                saveOptionDiv.innerHTML = `
                    <div class="save-option-card error">
                        <p>${t('saveFailed', { error: saveErrorMessage })}</p>
                        <button class="skip-btn" onclick="handleLogout()" style="margin-top: 10px;">${t('logout')}</button>
                    </div>
                `;
            }
        } catch (error) {
            console.error('?????:', error);
            const errorMessage = error && error.message ? `: ${error.message}` : '';
            saveOptionDiv.innerHTML = `
                <div class="save-option-card error">
                    <p>${t('saveFailed', { error: errorMessage })}</p>
                </div>
            `;
        }
    } else {
        // 未ログインの場合、保存提案を表示
        saveOptionDiv.innerHTML = `
            <div class="save-option-card">
                <h3>${i18n.t('saveOptionTitle')}</h3>
                <p>${i18n.t('saveOptionMessage')}</p>
                <p>${i18n.t('saveOptionDescription')}</p>
                <button class="save-btn" onclick="showRegisterModal()">${i18n.t('createAccount')}</button>
                <button class="save-btn" onclick="showLoginModal()">${i18n.t('login')}</button>
                <button class="skip-btn" onclick="hideSaveOption()">${i18n.t('skipForNow')}</button>
            </div>
        `;
    }
}

// 保存提案を非表示
function hideSaveOption() {
    const saveOptionDiv = document.getElementById('saveOption');
    if (saveOptionDiv) {
        saveOptionDiv.innerHTML = '';
    }
}

// メールアドレス登録モーダルを表示
function showRegisterModal() {
    const modal = document.getElementById('registerModal');
    if (modal) {
        modal.style.display = 'flex';
        // フォームをリセット
        const emailInput = document.getElementById('registerEmail');
        const passwordInput = document.getElementById('registerPassword');
        const errorDiv = document.getElementById('registerError');
        if (emailInput) emailInput.value = '';
        if (passwordInput) passwordInput.value = '';
        if (errorDiv) {
            errorDiv.style.display = 'none';
            errorDiv.textContent = '';
        }
    }
}

// メールアドレス登録モーダルを非表示
function hideRegisterModal() {
    const modal = document.getElementById('registerModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

// ログインモーダルを表示
function showLoginModal() {
    const modal = document.getElementById('loginModal');
    if (modal) {
        modal.style.display = 'flex';
        // フォームをリセット
        const emailInput = document.getElementById('loginEmail');
        const passwordInput = document.getElementById('loginPassword');
        const errorDiv = document.getElementById('loginError');
        if (emailInput) emailInput.value = '';
        if (passwordInput) passwordInput.value = '';
        if (errorDiv) {
            errorDiv.style.display = 'none';
            errorDiv.textContent = '';
        }
    }
}

// ログインモーダルを非表示
function hideLoginModal() {
    const modal = document.getElementById('loginModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

// ログイン処理
async function handleLogin() {
    const emailInput = document.getElementById('loginEmail');
    const passwordInput = document.getElementById('loginPassword');
    const errorDiv = document.getElementById('loginError');
    const submitBtn = document.getElementById('loginSubmitBtn');
    
    if (!emailInput || !passwordInput) return;
    
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    
    if (!email || !password) {
        if (errorDiv) {
            errorDiv.textContent = t('loginErrorMissing');
            errorDiv.style.display = 'block';
        }
        return;
    }
    
    // ボタンを無効化
    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = t('loginProcessing');
    }
    
    if (errorDiv) {
        errorDiv.style.display = 'none';
    }
    
    try {
        // ログイン
        const loginResult = await loginWithEmail(email, password);
        
        if (!loginResult.success) {
            if (errorDiv) {
                errorDiv.textContent = loginResult.error || t('loginError');
                errorDiv.style.display = 'block';
            }
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = t('login');
            }
            return;
        }
        
        // ログイン成功後、Supabaseから解答履歴を同期
        if (typeof syncAnswersFromSupabase === 'function') {
            try {
                const syncResult = await syncAnswersFromSupabase();
                if (syncResult.success && syncResult.answers && syncResult.answers.length > 0) {
                    // 解答履歴を同期した場合、testオブジェクトを更新
                    test.answers = syncResult.answers;
                    test.currentQuestionIndex = syncResult.answers.length;
                    localStorage.setItem('personalityTestAnswers', JSON.stringify(syncResult.answers));
                    console.log('Supabaseから解答履歴を同期しました:', syncResult.answers.length, '件');
                }
            } catch (e) {
                console.warn('解答履歴の同期に失敗しました:', e);
            }
        }
        
        // ??????????????????
        let saveResult = { success: false };
        if (test.answers.length > 0) {
            const results = test.calculateResults();
            saveResult = await saveDiagnosisResultsToSupabase(
                results,
                test.answers,
                test.questions
            );
        }
        
        // モーダルを閉じて、保存完了メッセージを表示
        hideLoginModal();
        
        const saveOptionDiv = document.getElementById('saveOption');
        if (saveOptionDiv) {
            if (saveResult.success) {
                saveOptionDiv.innerHTML = `
                    <div class="save-option-card success">
                        <p>${t('loginSuccessSaved')}</p>
                        <button class="skip-btn" onclick="handleLogout()" style="margin-top: 10px;">${t('logout')}</button>
                    </div>
                `;
            } else if (saveResult.code === 'DUPLICATE') {
                saveOptionDiv.innerHTML = `
                    <div class="save-option-card info">
                        <p>${t('loginSuccessExists')}</p>
                        <button class="skip-btn" onclick="handleLogout()" style="margin-top: 10px;">${t('logout')}</button>
                    </div>
                `;
            } else {
                saveOptionDiv.innerHTML = `
                    <div class="save-option-card info">
                        <p>${t('loginSuccessSaveFailed')}</p>
                        <button class="skip-btn" onclick="handleLogout()" style="margin-top: 10px;">${t('logout')}</button>
                    </div>
                `;
            }
        }
    } catch (error) {
        console.error('ログイン処理エラー:', error);
        if (errorDiv) {
            errorDiv.textContent = error.message || t('loginErrorGeneric');
            errorDiv.style.display = 'block';
        }
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = t('login');
        }
    }
}

// ログアウト処理
async function handleLogout() {
    try {
        const result = await logout();
        if (result.success) {
            // 保存提案UIを更新
            const saveOptionDiv = document.getElementById('saveOption');
            if (saveOptionDiv) {
                const results = test.calculateResults();
                await showSaveOption(results);
            }
        }
    } catch (error) {
        console.error('ログアウト処理エラー:', error);
        alert(t('logoutFailed', { error: error.message }));
    }
}

// メールアドレス登録処理
async function handleRegister() {
    const emailInput = document.getElementById('registerEmail');
    const passwordInput = document.getElementById('registerPassword');
    const errorDiv = document.getElementById('registerError');
    const submitBtn = document.getElementById('registerSubmitBtn');
    
    if (!emailInput || !passwordInput) return;
    
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    
    if (!email || !password) {
        if (errorDiv) {
            errorDiv.textContent = t('registerErrorMissing');
            errorDiv.style.display = 'block';
        }
        return;
    }
    
    if (password.length < 6) {
        if (errorDiv) {
            errorDiv.textContent = t('registerErrorPasswordLength');
            errorDiv.style.display = 'block';
        }
        return;
    }
    
    // ボタンを無効化
    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = t('registerProcessing');
    }
    
    if (errorDiv) {
        errorDiv.style.display = 'none';
    }
    
    try {
        // 1. アカウント作成
        const registerResult = await registerWithEmail(email, password);
        
        if (!registerResult.success) {
            if (errorDiv) {
                errorDiv.textContent = registerResult.error || t('registerError');
                errorDiv.style.display = 'block';
            }
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = t('createAccount');
            }
            return;
        }
        
        // 2. データ移行
        const results = test.calculateResults();
        const migrateResult = await migrateLocalStorageToSupabase(
            registerResult.user.id,
            test.answers,
            test.questions
        );
        
        if (migrateResult.success && migrateResult.migrated) {
            // 3. スコアを保存
            const externalResponseId = crypto.randomUUID();
            await saveDiagnosisScoresToSupabase(
                registerResult.user.id,
                externalResponseId,
                test.answers,
                test.questions,
                results
            );
        }
        
        // 4. 診断結果を保存
        const saveResult = await saveDiagnosisResultsToSupabase(
            results,
            test.answers,
            test.questions
        );
        
        // 5. モーダルを閉じて、保存完了メッセージを表示
        hideRegisterModal();
        
        const saveOptionDiv = document.getElementById('saveOption');
        if (saveOptionDiv) {
            if (saveResult.success) {
                saveOptionDiv.innerHTML = `
                    <div class="save-option-card success">
                        <p>${t('registerSuccessSaved')}</p>
                        <button class="skip-btn" onclick="handleLogout()" style="margin-top: 10px;">${t('logout')}</button>
                    </div>
                `;
            } else {
                saveOptionDiv.innerHTML = `
                    <div class="save-option-card info">
                        <p>${t('registerSuccessSaveFailed')}</p>
                        <button class="skip-btn" onclick="handleLogout()" style="margin-top: 10px;">${t('logout')}</button>
                    </div>
                `;
            }
        }
    } catch (error) {
        console.error('登録処理エラー:', error);
        if (errorDiv) {
            errorDiv.textContent = error.message || t('registerErrorGeneric');
            errorDiv.style.display = 'block';
        }
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = t('createAccount');
        }
    }
}

// リセットして再開
PersonalityTest.prototype.resetAndRestart = function() {
    this.reset();
    currentAnswer = null;
    document.getElementById('resultSection').classList.remove('active');
    document.getElementById('questionSection').classList.add('active');
    document.getElementById('results').innerHTML = '';
    displayQuestion();
};

// 診断開始イベント（初回のみ）
let testStartedTracked = false;

// 初期化（ログイン時はSupabaseから解答履歴を同期）
async function initializeTest() {
    // ログイン状態をチェック
    const authStatus = await checkAuthStatus();
    
    if (authStatus.isLoggedIn) {
        // ログイン済みの場合、Supabaseから解答履歴を同期
        if (typeof syncAnswersFromSupabase === 'function') {
            try {
                const syncResult = await syncAnswersFromSupabase();
                if (syncResult.success && syncResult.answers && syncResult.answers.length > 0) {
                    console.log('Supabaseから解答履歴を同期しました:', syncResult.answers.length, '件');
                }
            } catch (e) {
                console.warn('解答履歴の同期に失敗しました:', e);
            }
        }
    }
    
    await refreshQuestionsForLanguage();
    
    // LocalStorageから解答を読み込み
    test.loadAnswers();
    
    // ページコンテンツを初期化
    updatePageContent();
    
    // 診断開始をトラッキング（初回質問表示時）
    if (test.answers.length === 0 && !testStartedTracked) {
        gtag('event', 'test_started', {
            'event_category': '診断',
            'event_label': '性格診断',
            'value': 1
        });
        testStartedTracked = true;
    }
    
    displayQuestion();
}

// キーボード 1-5 で回答を選択(質問画面のみ)
document.addEventListener('keydown', (e) => {
    if (!document.getElementById('questionSection').classList.contains('active')) return;
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    const n = parseInt(e.key, 10);
    if (n >= 1 && n <= 5) {
        const btns = document.querySelectorAll('#options .option-btn');
        if (btns[n - 1]) btns[n - 1].click();
    }
});

// 結果の共有カード(P5で相性診断リンクに拡張予定)
function buildResultSummary(results) {
    const lines = [
        `Profilecode ${t('results')}`,
        `${t('careerAptitude')}: ${window.READING.career[results.profilecode.career.type][0]}`,
        `${t('learningStyle')}: ${window.READING.learning[results.profilecode.learning.type][0]}`,
        `MBTI: ${results.mbti.type} (${results.mbti.typeName})`,
        'https://profilecode.codes/'
    ];
    return lines.join('\n');
}

function renderShareCard(results) {
    const el = document.getElementById('shareCard');
    if (!el) return;
    window.__pcLastResults = results;
    const canShare = typeof navigator.share === 'function';

    // 相性診断への導線: ?return=compat で来た場合は「相性診断にもどる」を最優先表示
    const returnCompat = new URLSearchParams(location.search).get('return') === 'compat';
    const compatReturnHtml = returnCompat ? `
        <div class="share-card share-card--compat">
            <h3>${t('compatReturnTitle')}</h3>
            <p>${t('compatReturnDesc')}</p>
            <div class="share-card-buttons">
                <a class="action-btn btn-share" href="/compatibility/" onclick="pcTrack('compat_gate_test_started', {step: 'returned'})">${t('compatReturnButton')}</a>
            </div>
        </div>` : '';

    el.innerHTML = `
        ${compatReturnHtml}
        <div class="share-card">
            <h3>${t('shareResultTitle')}</h3>
            <p>${t('shareResultDesc')}</p>
            <div class="share-card-buttons">
                <a class="action-btn btn-share" href="/compatibility/" onclick="pcTrack('compat_share_opened', {method: 'result_card'})">${t('compatOpenButton')}</a>
                ${canShare ? `<button class="action-btn btn-share-copy" onclick="shareResult()">${t('shareButton')}</button>` : ''}
                <button class="action-btn btn-share-copy" onclick="copyResultSummary(this)">${t('copyButton')}</button>
            </div>
        </div>`;
}

async function shareResult() {
    if (!window.__pcLastResults) return;
    if (typeof pcTrack === 'function') pcTrack('compat_share_opened', { method: 'webshare' });
    try {
        await navigator.share({ text: buildResultSummary(window.__pcLastResults) });
    } catch (e) {
        /* user cancelled */
    }
}

async function copyResultSummary(btn) {
    if (!window.__pcLastResults) return;
    if (typeof pcTrack === 'function') pcTrack('compat_share_opened', { method: 'copy' });
    try {
        await navigator.clipboard.writeText(buildResultSummary(window.__pcLastResults));
        const original = btn.textContent;
        btn.textContent = t('copiedToast');
        setTimeout(() => { btn.textContent = original; }, 1600);
    } catch (e) {
        /* clipboard unavailable (http) — silently ignore */
    }
}

// 初期化を実行
initializeTest();
