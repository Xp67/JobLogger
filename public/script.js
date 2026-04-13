document.addEventListener('DOMContentLoaded', () => {
    // ─── DOM Elements ─────────────────────────────────────────────────────────
    const taskInput = document.getElementById('taskInput');
    const addBtn = document.getElementById('addBtn');
    const taskList = document.getElementById('taskList');
    const taskCount = document.getElementById('taskCount');
    const sendEmailBtn = document.getElementById('sendEmailBtn');
    const toast = document.getElementById('toast');
    const saveJobCheckbox = document.getElementById('saveJobCheckbox');

    const openSettingsBtn = document.getElementById('openSettingsBtn');
    const closeSettingsBtn = document.getElementById('closeSettingsBtn');
    const settingsModal = document.getElementById('settingsModal');
    const settingsForm = document.getElementById('settingsForm');
    const emailList = document.getElementById('emailList');
    const addEmailBtn = document.getElementById('addEmailBtn');
    const newEmailInput = document.getElementById('newEmailInput');
    const receiverEmailsInput = document.getElementById('receiverEmailsInput');

    const openHistoryBtn = document.getElementById('openHistoryBtn');
    const closeHistoryBtn = document.getElementById('closeHistoryBtn');
    const historyModal = document.getElementById('historyModal');
    const historyListContainer = document.getElementById('historyListContainer');
    const historySearchInput = document.getElementById('historySearchInput');

    const addChecklistBtn = document.getElementById('addChecklistBtn');
    const toggleChecklistLockBtn = document.getElementById('toggleChecklistLockBtn');
    const lockIcon = document.getElementById('lockIcon');
    const unlockIcon = document.getElementById('unlockIcon');
    const addChecklistForm = document.getElementById('addChecklistForm');
    const checklistInput = document.getElementById('checklistInput');
    const checklistMultiple = document.getElementById('checklistMultiple');
    const saveChecklistBtn = document.getElementById('saveChecklistBtn');
    const cancelChecklistBtn = document.getElementById('cancelChecklistBtn');
    const checklistUl = document.getElementById('checklistUl');
    const checklistCount = document.getElementById('checklistCount');

    const editTaskModal = document.getElementById('editTaskModal');
    const closeEditTaskBtn = document.getElementById('closeEditTaskBtn');
    const editTaskForm = document.getElementById('editTaskForm');
    const editTaskInput = document.getElementById('editTaskInput');
    const editTaskTimeInput = document.getElementById('editTaskTimeInput');
    const editChecklistModal = document.getElementById('editChecklistModal');
    const closeEditChecklistBtn = document.getElementById('closeEditChecklistBtn');
    const editChecklistForm = document.getElementById('editChecklistForm');
    const editChecklistInput = document.getElementById('editChecklistInput');
    const editChecklistMultiple = document.getElementById('editChecklistMultiple');

    // Saved Jobs
    const savedJobsContainer = document.getElementById('savedJobsContainer');
    const openGroupSettingsBtn = document.getElementById('openGroupSettingsBtn');
    const groupSettingsModal = document.getElementById('groupSettingsModal');
    const closeGroupSettingsBtn = document.getElementById('closeGroupSettingsBtn');
    const newGroupInput = document.getElementById('newGroupInput');
    const addGroupBtn = document.getElementById('addGroupBtn');
    const groupListUl = document.getElementById('groupList');

    const toggleSavedJobsLockBtn = document.getElementById('toggleSavedJobsLockBtn');
    const savedJobsLockIcon = document.getElementById('savedJobsLockIcon');
    const savedJobsUnlockIcon = document.getElementById('savedJobsUnlockIcon');

    const moveSavedJobModal = document.getElementById('moveSavedJobModal');
    const closeMoveSavedJobBtn = document.getElementById('closeMoveSavedJobBtn');
    const moveSavedJobForm = document.getElementById('moveSavedJobForm');
    const moveSavedJobDesc = document.getElementById('moveSavedJobDesc');
    const moveSavedJobGroup = document.getElementById('moveSavedJobGroup');

    const editSavedJobModal = document.getElementById('editSavedJobModal');
    const closeEditSavedJobBtn = document.getElementById('closeEditSavedJobBtn');
    const editSavedJobForm = document.getElementById('editSavedJobForm');
    const editSavedJobInput = document.getElementById('editSavedJobInput');

    const addJobToGroupModal = document.getElementById('addJobToGroupModal');
    const closeAddJobToGroupBtn = document.getElementById('closeAddJobToGroupBtn');
    const addJobToGroupForm = document.getElementById('addJobToGroupForm');
    const addJobToGroupInput = document.getElementById('addJobToGroupInput');

    // Cron
    const openCronBtn = document.getElementById('openCronBtn');
    const cronModal = document.getElementById('cronModal');
    const closeCronBtn = document.getElementById('closeCronBtn');
    const cronLabelInput = document.getElementById('cronLabelInput');
    const cronTimeInput = document.getElementById('cronTimeInput');
    const cronExpressionInput = document.getElementById('cronExpressionInput');
    const cronActionSelect = document.getElementById('cronActionSelect');
    const addCronBtn = document.getElementById('addCronBtn');
    const cronListUl = document.getElementById('cronList');

    let emailsArray = [];
    let isChecklistUnlocked = false;
    let isSavedJobsUnlocked = false;
    let checklistData = [];
    let checklistCompletedData = {};
    let editingTaskId = null;
    let editingChecklistId = null;
    let groupsData = [];
    let savedJobsData = [];
    let savedJobsCompletedData = {};
    let movingJobId = null;
    let editingSavedJobId = null;
    let addingJobToGroupId = null;
    let openGroupId = null; // which regular group is open

    // Gamification DOM
    const playerNameEl = document.getElementById('playerName');
    const playerLevelEl = document.getElementById('playerLevel');
    const xpBarFill = document.getElementById('xpBarFill');
    const xpLabel = document.getElementById('xpLabel');
    const dailyScore = document.getElementById('dailyScore');
    const dailyBarFill = document.getElementById('dailyBarFill');
    const dailyBarContainer = dailyBarFill ? dailyBarFill.parentElement : null;
    const editDailyMaxBtn = document.getElementById('editDailyMaxBtn');
    const taskPointsInput = document.getElementById('taskPointsInput');
    const checklistPointsInput = document.getElementById('checklistPointsInput');
    const editTaskPointsInput = document.getElementById('editTaskPointsInput');
    const editChecklistPointsInput = document.getElementById('editChecklistPointsInput');
    const editSavedJobPointsInput = document.getElementById('editSavedJobPointsInput');
    const addJobToGroupPointsInput = document.getElementById('addJobToGroupPointsInput');
    const playerNameInput = document.getElementById('playerNameInput');
    const confettiCanvas = document.getElementById('confettiCanvas');
    const confettiCtx = confettiCanvas ? confettiCanvas.getContext('2d') : null;

    // Checklist & Todo UI
    const toggleChecklistBtn = document.getElementById('toggleChecklistBtn');
    const collapseChecklistIcon = document.getElementById('collapseChecklistIcon');
    const expandChecklistIcon = document.getElementById('expandChecklistIcon');
    const checklistContentWrapper = document.getElementById('checklistContentWrapper');

    const todoCount = document.getElementById('todoCount');
    const toggleTodoBtn = document.getElementById('toggleTodoBtn');
    const collapseTodoIcon = document.getElementById('collapseTodoIcon');
    const expandTodoIcon = document.getElementById('expandTodoIcon');
    const toggleTodoLockBtn = document.getElementById('toggleTodoLockBtn');
    const todoLockIcon = document.getElementById('todoLockIcon');
    const todoUnlockIcon = document.getElementById('todoUnlockIcon');
    const todoContentWrapper = document.getElementById('todoContentWrapper');
    const addTodoForm = document.getElementById('addTodoForm');
    const todoInput = document.getElementById('todoInput');
    const todoPointsInput = document.getElementById('todoPointsInput');
    const saveTodoBtn = document.getElementById('saveTodoBtn');
    const todoUl = document.getElementById('todoUl');
    const todoSearchInput = document.getElementById('todoSearchInput');

    const editTodoModal = document.getElementById('editTodoModal');
    const editTodoForm = document.getElementById('editTodoForm');
    const editTodoInput = document.getElementById('editTodoInput');
    const editTodoPointsInput = document.getElementById('editTodoPointsInput');
    const closeEditTodoBtn = document.getElementById('closeEditTodoBtn');

    let todoData = [];
    let editingTodoId = null;
    let isChecklistCollapsed = false;
    let isTodoCollapsed = false;
    let isTodoUnlocked = false;

    let gamState = { playerName: 'Player', totalXP: 0, level: 1, currentLevelXP: 0, nextLevelXP: 13, dailyPoints: 0, dailyPointsMax: 200 };

    const API_URL = '/api';

    // ─── Init ─────────────────────────────────────────────────────────────────
    fetchGamification();
    fetchTasks();
    fetchChecklist();
    fetchTodos();
    fetchSavedJobs();
    resizeConfettiCanvas();

    // ─── Event Listeners ──────────────────────────────────────────────────────
    addBtn.addEventListener('click', addTask);
    sendEmailBtn.addEventListener('click', sendEmail);
    taskInput.addEventListener('keypress', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); addTask(); } });

    openSettingsBtn.addEventListener('click', openSettings);
    closeSettingsBtn.addEventListener('click', () => settingsModal.classList.add('hidden'));
    settingsModal.addEventListener('click', e => { if (e.target === settingsModal) settingsModal.classList.add('hidden'); });
    settingsForm.addEventListener('submit', saveSettings);
    addEmailBtn.addEventListener('click', addEmail);
    newEmailInput.addEventListener('keypress', e => { if (e.key === 'Enter') { e.preventDefault(); addEmail(); } });

    if (toggleChecklistBtn) toggleChecklistBtn.addEventListener('click', toggleChecklistCollapse);
    if (toggleChecklistLockBtn) toggleChecklistLockBtn.addEventListener('click', toggleChecklistLock);
    if (saveChecklistBtn) saveChecklistBtn.addEventListener('click', saveChecklistItem);

    if (toggleTodoBtn) toggleTodoBtn.addEventListener('click', toggleTodoCollapse);
    if (toggleTodoLockBtn) toggleTodoLockBtn.addEventListener('click', toggleTodoLock);
    if (saveTodoBtn) saveTodoBtn.addEventListener('click', saveTodoItem);
    if (todoInput) todoInput.addEventListener('keypress', e => { if (e.key === 'Enter') { e.preventDefault(); saveTodoItem(); } });
    
    if (closeEditTodoBtn) closeEditTodoBtn.addEventListener('click', () => editTodoModal.classList.add('hidden'));
    if (editTodoForm) editTodoForm.addEventListener('submit', submitEditTodo);

    if (todoSearchInput) {
        const todoSection = todoSearchInput.closest('.todo-section');
        
        const focusTodoSection = () => {
            if (todoSection) {
                todoSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        };

        todoSearchInput.addEventListener('focus', focusTodoSection);

        todoSearchInput.addEventListener('input', () => {
            const term = todoSearchInput.value.toLowerCase();
            const allTodos = todoUl.querySelectorAll('.checklist-item');
            allTodos.forEach(li => {
                const desc = li.querySelector('.checklist-desc').textContent.toLowerCase();
                if (desc.includes(term)) {
                    li.style.display = '';
                } else {
                    li.style.display = 'none';
                }
            });
        });
    }

    openHistoryBtn.addEventListener('click', openHistory);
    historySearchInput.addEventListener('input', () => {
        const term = historySearchInput.value.toLowerCase();
        const allDays = historyListContainer.querySelectorAll('.history-item');
        allDays.forEach(dayEl => {
            const tasks = dayEl.querySelectorAll('.history-task-li');
            let hasMatch = false;
            tasks.forEach(taskEl => {
                if (taskEl.textContent.toLowerCase().includes(term)) {
                    taskEl.style.display = '';
                    hasMatch = true;
                } else {
                    taskEl.style.display = 'none';
                }
            });
            if (hasMatch || term === '') {
                dayEl.style.display = '';
                if (term !== '') {
                    dayEl.querySelector('.history-content').classList.add('open');
                    dayEl.querySelector('.chevron').classList.add('open');
                } else {
                    dayEl.querySelector('.history-content').classList.remove('open');
                    dayEl.querySelector('.chevron').classList.remove('open');
                }
            } else {
                dayEl.style.display = 'none';
            }
        });
    });
    closeHistoryBtn.addEventListener('click', () => historyModal.classList.add('hidden'));
    historyModal.addEventListener('click', e => { if (e.target === historyModal) historyModal.classList.add('hidden'); });

    closeEditTaskBtn.addEventListener('click', () => editTaskModal.classList.add('hidden'));
    editTaskModal.addEventListener('click', e => { if (e.target === editTaskModal) editTaskModal.classList.add('hidden'); });
    editTaskForm.addEventListener('submit', submitEditTask);

    closeEditChecklistBtn.addEventListener('click', () => editChecklistModal.classList.add('hidden'));
    editChecklistModal.addEventListener('click', e => { if (e.target === editChecklistModal) editChecklistModal.classList.add('hidden'); });
    editChecklistForm.addEventListener('submit', submitEditChecklist);

    toggleChecklistLockBtn.addEventListener('click', toggleChecklistLock);
    addChecklistBtn.addEventListener('click', () => { addChecklistForm.classList.remove('hidden'); checklistInput.focus(); });
    cancelChecklistBtn.addEventListener('click', () => { addChecklistForm.classList.add('hidden'); checklistInput.value = ''; checklistMultiple.checked = false; });
    saveChecklistBtn.addEventListener('click', saveChecklistItem);
    checklistInput.addEventListener('keypress', e => { if (e.key === 'Enter') { e.preventDefault(); saveChecklistItem(); } });

    // Saved Jobs groups modal
    openGroupSettingsBtn.addEventListener('click', openGroupSettings);
    closeGroupSettingsBtn.addEventListener('click', () => groupSettingsModal.classList.add('hidden'));
    groupSettingsModal.addEventListener('click', e => { if (e.target === groupSettingsModal) groupSettingsModal.classList.add('hidden'); });
    addGroupBtn.addEventListener('click', addGroup);
    newGroupInput.addEventListener('keypress', e => { if (e.key === 'Enter') { e.preventDefault(); addGroup(); } });

    toggleSavedJobsLockBtn.addEventListener('click', () => {
        isSavedJobsUnlocked = !isSavedJobsUnlocked;
        if (isSavedJobsUnlocked) {
            savedJobsLockIcon.classList.add('hidden'); savedJobsUnlockIcon.classList.remove('hidden');
            showToast('Modifiche Lavori Salvati abilitate', 'success');
        } else {
            savedJobsLockIcon.classList.remove('hidden'); savedJobsUnlockIcon.classList.add('hidden');
            showToast('Modifiche Lavori Salvati bloccate', 'success');
        }
        renderSavedJobs();
    });

    // Move saved job modal
    closeMoveSavedJobBtn.addEventListener('click', () => moveSavedJobModal.classList.add('hidden'));
    moveSavedJobModal.addEventListener('click', e => { if (e.target === moveSavedJobModal) moveSavedJobModal.classList.add('hidden'); });
    moveSavedJobForm.addEventListener('submit', submitMoveSavedJob);

    // Edit saved job modal
    closeEditSavedJobBtn.addEventListener('click', () => editSavedJobModal.classList.add('hidden'));
    editSavedJobModal.addEventListener('click', e => { if (e.target === editSavedJobModal) editSavedJobModal.classList.add('hidden'); });
    editSavedJobForm.addEventListener('submit', submitEditSavedJob);

    // Add job to group modal
    closeAddJobToGroupBtn.addEventListener('click', () => addJobToGroupModal.classList.add('hidden'));
    addJobToGroupModal.addEventListener('click', e => { if (e.target === addJobToGroupModal) addJobToGroupModal.classList.add('hidden'); });
    addJobToGroupForm.addEventListener('submit', submitAddJobToGroup);

    // Cron modal
    // Cron modal
    openCronBtn.addEventListener('click', openCronModal);
    closeCronBtn.addEventListener('click', () => cronModal.classList.add('hidden'));
    cronModal.addEventListener('click', e => { if (e.target === cronModal) cronModal.classList.add('hidden'); });
    addCronBtn.addEventListener('click', addCronJob);
    cronTimeInput.addEventListener('change', () => {
        if (!cronTimeInput.value) return;
        const [hours, minutes] = cronTimeInput.value.split(':');
        cronExpressionInput.value = `${parseInt(minutes)} ${parseInt(hours)} * * *`;
    });
    cronExpressionInput.addEventListener('input', () => {
        const parts = cronExpressionInput.value.split(' ');
        if (parts.length === 5 && !parts[0].includes('*') && !parts[1].includes('*') && !isNaN(parts[0]) && !isNaN(parts[1])) {
            const h = parts[1].padStart(2, '0');
            const m = parts[0].padStart(2, '0');
            cronTimeInput.value = `${h}:${m}`;
        } else {
            cronTimeInput.value = '';
        }
    });

    // ─── Toast ────────────────────────────────────────────────────────────────
    function showToast(message, type) {
        toast.textContent = message;
        toast.className = `toast ${type}`;
        setTimeout(() => toast.className = 'toast hidden', 3000);
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // ─── GAMIFICATION ────────────────────────────────────────────────────────
    // ═══════════════════════════════════════════════════════════════════════════
    function resizeConfettiCanvas() {
        if (!confettiCanvas) return;
        confettiCanvas.width = window.innerWidth;
        confettiCanvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeConfettiCanvas);

    async function fetchGamification() {
        try {
            const res = await fetch(`${API_URL}/gamification`);
            if (res.ok) {
                gamState = await res.json();
                updateGamificationUI();
            }
        } catch { /* silent */ }
    }

    function updateGamificationUI() {
        if (playerNameEl) playerNameEl.textContent = gamState.playerName;
        if (playerLevelEl) playerLevelEl.textContent = `Lv. ${gamState.level}`;
        if (xpBarFill) {
            const pct = gamState.nextLevelXP > 0 ? Math.min((gamState.currentLevelXP / gamState.nextLevelXP) * 100, 100) : 0;
            xpBarFill.style.width = pct + '%';
        }
        if (xpLabel) xpLabel.textContent = `${gamState.currentLevelXP} / ${gamState.nextLevelXP} XP`;
        if (dailyScore) dailyScore.textContent = `${gamState.dailyPoints} / ${gamState.dailyPointsMax}`;
        if (dailyBarFill) {
            const dailyPct = gamState.dailyPointsMax > 0 ? (gamState.dailyPoints / gamState.dailyPointsMax) * 100 : 0;
            dailyBarFill.style.width = Math.min(dailyPct, 100) + '%';
            if (dailyPct >= 100) {
                dailyBarFill.classList.add('overflow');
                if (dailyBarContainer) dailyBarContainer.classList.add('complete');
            } else {
                dailyBarFill.classList.remove('overflow');
                if (dailyBarContainer) dailyBarContainer.classList.remove('complete');
            }
        }
    }

    function handleGamificationResult(gamResult) {
        if (!gamResult) return;
        fetchGamification();
        if (gamResult.leveledUp) {
            setTimeout(() => {
                showGamToast(`🎉 Livello ${gamResult.newLevel} raggiunto!`, 'levelup');
                launchConfetti();
            }, 300);
        } else if (gamResult.dailyComplete) {
            setTimeout(() => {
                showGamToast('⚡ Obiettivo giornaliero completato!', 'daily-complete');
                launchConfetti();
            }, 300);
        }
    }

    function showGamToast(message, type) {
        toast.textContent = message;
        toast.className = `toast ${type}`;
        setTimeout(() => toast.className = 'toast hidden', 4000);
    }

    if (editDailyMaxBtn) {
        editDailyMaxBtn.addEventListener('click', async () => {
            const newMax = prompt('Nuovo obiettivo giornaliero (punti):', gamState.dailyPointsMax);
            if (newMax && !isNaN(newMax) && parseInt(newMax) > 0) {
                try {
                    await fetch(`${API_URL}/gamification`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ dailyPointsMax: parseInt(newMax) }) });
                    await fetchGamification();
                    showToast('Obiettivo aggiornato', 'success');
                } catch { showToast('Errore', 'error'); }
            }
        });
    }

    // ─── Confetti System ─────────────────────────────────────────────────────
    let confettiParticles = [];
    let confettiAnimId = null;

    function launchConfetti() {
        if (!confettiCtx || !confettiCanvas) return;
        resizeConfettiCanvas();
        const colors = ['#ffd700', '#ff8c00', '#f85149', '#a371f7', '#58a6ff', '#39d353', '#f778ba', '#ffffff'];
        const w = confettiCanvas.width;
        const h = confettiCanvas.height;

        for (let i = 0; i < 120; i++) {
            const fromLeft = i < 60;
            confettiParticles.push({
                x: fromLeft ? -10 : w + 10,
                y: Math.random() * h * 0.6,
                vx: (fromLeft ? 1 : -1) * (Math.random() * 8 + 4),
                vy: -(Math.random() * 6 + 2),
                gravity: 0.12 + Math.random() * 0.08,
                size: Math.random() * 8 + 4,
                color: colors[Math.floor(Math.random() * colors.length)],
                rotation: Math.random() * 360,
                rotationSpeed: (Math.random() - 0.5) * 12,
                opacity: 1,
                decay: 0.005 + Math.random() * 0.005,
                shape: Math.random() > 0.5 ? 'rect' : 'circle'
            });
        }

        if (!confettiAnimId) animateConfetti();
    }

    function animateConfetti() {
        if (!confettiCtx) return;
        confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

        confettiParticles = confettiParticles.filter(p => p.opacity > 0);

        confettiParticles.forEach(p => {
            p.x += p.vx;
            p.vy += p.gravity;
            p.y += p.vy;
            p.vx *= 0.99;
            p.rotation += p.rotationSpeed;
            p.opacity -= p.decay;

            confettiCtx.save();
            confettiCtx.globalAlpha = Math.max(0, p.opacity);
            confettiCtx.translate(p.x, p.y);
            confettiCtx.rotate((p.rotation * Math.PI) / 180);
            confettiCtx.fillStyle = p.color;

            if (p.shape === 'rect') {
                confettiCtx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
            } else {
                confettiCtx.beginPath();
                confettiCtx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
                confettiCtx.fill();
            }
            confettiCtx.restore();
        });

        if (confettiParticles.length > 0) {
            confettiAnimId = requestAnimationFrame(animateConfetti);
        } else {
            confettiAnimId = null;
            confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
        }
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // ─── TASKS ────────────────────────────────────────────────────────────────
    // ═══════════════════════════════════════════════════════════════════════════
    async function fetchTasks() {
        try { const res = await fetch(`${API_URL}/tasks`); renderTasks(await res.json()); }
        catch { showToast('Errore nel caricamento dei task', 'error'); }
    }

    async function addTask() {
        const description = taskInput.value.trim();
        if (!description) return;
        const points = Math.min(Math.max(parseInt(taskPointsInput.value) || 5, 1), 50);
        addBtn.disabled = true;
        try {
            const res = await fetch(`${API_URL}/tasks`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ description, points }) });
            if (res.ok) {
                const result = await res.json();
                taskInput.value = '';
                taskPointsInput.value = '5';
                if (saveJobCheckbox.checked) {
                    await fetch(`${API_URL}/saved-jobs`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ description, groupId: 'unassigned', points }) });
                    saveJobCheckbox.checked = false;
                    fetchSavedJobs();
                }
                await fetchTasks();
                taskList.scrollTop = taskList.scrollHeight;
                showToast('Attività aggiunta', 'success');
                handleGamificationResult(result.gamification);
            } else { throw new Error(); }
        } catch { showToast("Errore durante l'aggiunta", 'error'); }
        finally { addBtn.disabled = false; }
    }

    async function deleteTask(id) {
        try {
            const res = await fetch(`${API_URL}/tasks/${id}`, { method: 'DELETE' });
            if (res.ok) { fetchTasks(); fetchChecklist(); fetchSavedJobs(); fetchGamification(); showToast('Attività rimossa', 'success'); }
        } catch { showToast('Errore durante la rimozione', 'error'); }
    }

    function renderTasks(tasks) {
        taskList.innerHTML = '';
        taskCount.textContent = tasks.length;
        if (tasks.length === 0) { taskList.innerHTML = '<li class="task-item" style="justify-content: center; color: #8b949e;">Nessuna attività registrata oggi.</li>'; return; }
        tasks.forEach(task => {
            const li = document.createElement('li');
            li.className = 'task-item';
            const pts = task.points || 0;
            const ptsBadge = pts > 0 ? `<span class="task-points-badge">⭐ ${pts}</span>` : '';
            li.innerHTML = `<div class="task-content"><span class="task-time">${task.time}</span><span class="task-desc">${ptsBadge} ${task.description}</span></div><div class="task-actions"><button class="edit-btn" title="Modifica"><svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg></button><button class="delete-btn" title="Rimuovi"><svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg></button></div>`;
            li.querySelector('.edit-btn').addEventListener('click', () => { 
                editingTaskId = task.id; 
                editTaskInput.value = task.description; 
                editTaskTimeInput.value = task.time;
                if (editTaskPointsInput) editTaskPointsInput.value = task.points || 5;
                editTaskModal.classList.remove('hidden'); 
                editTaskInput.focus(); 
            });
            li.querySelector('.delete-btn').addEventListener('click', () => deleteTask(task.id));
            taskList.appendChild(li);
        });
    }

    async function submitEditTask(e) {
        e.preventDefault();
        const newDesc = editTaskInput.value.trim();
        const newTime = editTaskTimeInput.value;
        if (!newDesc || !editingTaskId || !newTime) return;
        const btn = editTaskForm.querySelector('button[type="submit"]'); btn.disabled = true; btn.textContent = 'Salvataggio...';
        try {
            const res = await fetch(`${API_URL}/tasks/${editingTaskId}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ description: newDesc, time: newTime }) });
            if (res.ok) { await fetchTasks(); showToast('Attività modificata', 'success'); editTaskModal.classList.add('hidden'); }
            else throw new Error();
        } catch { showToast('Errore durante la modifica', 'error'); }
        finally { btn.disabled = false; btn.textContent = 'Salva Modifiche'; editingTaskId = null; }
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // ─── SEND EMAIL ───────────────────────────────────────────────────────────
    // ═══════════════════════════════════════════════════════════════════════════
    async function sendEmail() {
        if (parseInt(taskCount.textContent) === 0) { showToast('Nessuna attività da inviare!', 'error'); return; }
        if (!confirm("Sei sicuro di voler inviare il report di fine giornata?\nI lavori di oggi saranno archiviati nello storico e la lista verrà azzerata.")) return;
        sendEmailBtn.disabled = true;
        sendEmailBtn.innerHTML = '<svg class="animate-spin" width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg> Invio...';
        try {
            const res = await fetch(`${API_URL}/send-email`, { method: 'POST' });
            const data = await res.json();
            if (res.ok) { fetchTasks(); fetchChecklist(); fetchSavedJobs(); fetchGamification(); showToast('Report inviato con successo!', 'success'); }
            else showToast(data.error || "Errore nell'invio del report", 'error');
        } catch { showToast('Errore di connessione al server', 'error'); }
        finally { sendEmailBtn.disabled = false; sendEmailBtn.innerHTML = '<svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg> Invia Report'; }
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // ─── SETTINGS ─────────────────────────────────────────────────────────────
    // ═══════════════════════════════════════════════════════════════════════════
    async function openSettings() {
        settingsModal.classList.remove('hidden');
        try {
            const res = await fetch(`${API_URL}/settings`);
            if (res.ok) {
                const s = await res.json();
                document.getElementById('smtpHostInput').value = s.SMTP_HOST || '';
                document.getElementById('smtpPortInput').value = s.SMTP_PORT || '';
                document.getElementById('smtpSecureInput').value = s.SMTP_SECURE || 'false';
                document.getElementById('smtpUserInput').value = s.SMTP_USER || '';
                document.getElementById('smtpPassInput').value = s.SMTP_PASS || '';
                document.getElementById('senderNameInput').value = s.SENDER_NAME || '';
                emailsArray = (s.RECEIVER_EMAILS || '').split(',').map(e => e.trim()).filter(e => e.length > 0);
                renderEmails();
            }
            // Load player name
            const gamRes = await fetch(`${API_URL}/gamification`);
            if (gamRes.ok) {
                const g = await gamRes.json();
                if (playerNameInput) playerNameInput.value = g.playerName || '';
            }
        } catch { showToast('Errore nel caricamento impostazioni', 'error'); }
    }

    function renderEmails() {
        emailList.innerHTML = '';
        emailsArray.forEach((email, i) => {
            const li = document.createElement('li'); li.className = 'email-li';
            li.innerHTML = `<span>${email}</span><button type="button" class="email-remove-btn" title="Rimuovi"><svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg></button>`;
            li.querySelector('.email-remove-btn').addEventListener('click', () => { emailsArray.splice(i, 1); renderEmails(); });
            emailList.appendChild(li);
        });
    }

    function addEmail() {
        const val = newEmailInput.value.trim();
        if (val && /^\S+@\S+\.\S+$/.test(val)) { emailsArray.push(val); newEmailInput.value = ''; renderEmails(); }
        else if (val) showToast('Inserisci un indirizzo email valido', 'error');
    }

    async function saveSettings(e) {
        e.preventDefault();
        receiverEmailsInput.value = emailsArray.join(',');
        const data = Object.fromEntries(new FormData(settingsForm).entries());
        const btn = settingsForm.querySelector('button[type="submit"]'); btn.disabled = true; btn.textContent = 'Salvataggio...';
        try {
            const res = await fetch(`${API_URL}/settings`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
            // Save player name via gamification API
            const pName = playerNameInput ? playerNameInput.value.trim() : '';
            if (pName) {
                await fetch(`${API_URL}/gamification`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ playerName: pName }) });
                await fetchGamification();
            }
            if (res.ok) { showToast('Impostazioni salvate!', 'success'); settingsModal.classList.add('hidden'); } else throw new Error();
        } catch { showToast('Errore durante il salvataggio', 'error'); }
        finally { btn.disabled = false; btn.textContent = 'Salva Impostazioni'; }
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // ─── HISTORY ──────────────────────────────────────────────────────────────
    // ═══════════════════════════════════════════════════════════════════════════
    async function openHistory() {
        historyModal.classList.remove('hidden');
        historySearchInput.value = '';
        historyListContainer.innerHTML = '<div style="text-align:center; color:#8b949e;">Caricamento storico...</div>';
        try { const res = await fetch(`${API_URL}/history`); renderHistory(await res.json()); }
        catch { historyListContainer.innerHTML = '<div style="color:var(--danger); text-align:center;">Errore nel caricamento</div>'; }
    }

    function renderHistory(history) {
        if (!history || history.length === 0) { historyListContainer.innerHTML = '<div style="text-align:center; color:#8b949e;">Nessun report inviato finora.</div>'; return; }
        historyListContainer.innerHTML = history.map(day => `<div class="history-item"><div class="history-header" data-id="${day.id}"><div class="history-date">${day.date}</div><div class="history-header-actions"><button class="resend-btn" data-id="${day.id}" title="Reinvia email"><svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg> Reinvia</button><svg class="chevron" width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg></div></div><div class="history-content" id="content-${day.id}"><ul class="history-tasks">${day.tasks.map(t => `<li class="history-task-li"><span class="time">[${t.time}]</span><span>${t.description}</span></li>`).join('')}</ul></div></div>`).join('');
        historyListContainer.querySelectorAll('.history-header').forEach(header => {
            header.addEventListener('click', e => {
                if (e.target.closest('.resend-btn')) return;
                const id = header.getAttribute('data-id');
                historyListContainer.querySelector(`#content-${id}`).classList.toggle('open');
                header.querySelector('.chevron').classList.toggle('open');
            });
        });
        historyListContainer.querySelectorAll('.resend-btn').forEach(btn => {
            btn.addEventListener('click', async e => {
                e.stopPropagation();
                if (!confirm("Vuoi davvero reinviare una copia dell'email per questa giornata?")) return;
                const id = btn.getAttribute('data-id'); const orig = btn.innerHTML; btn.disabled = true; btn.innerHTML = '<svg class="animate-spin" width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg> Invio...';
                try { const res = await fetch(`${API_URL}/history/${id}/resend`, { method: 'POST' }); const d = await res.json(); if (res.ok) showToast('Email reinviata con successo!', 'success'); else showToast(d.error || 'Errore durante il reinvio', 'error'); }
                catch { showToast('Errore di rete', 'error'); }
                finally { btn.disabled = false; btn.innerHTML = orig; }
            });
        });
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // ─── CHECKLIST ────────────────────────────────────────────────────────────
    // ═══════════════════════════════════════════════════════════════════════════
    async function fetchChecklist() {
        try {
            const res = await fetch(`${API_URL}/checklist`);
            const data = await res.json();
            checklistData = data.checklist;
            checklistCompletedData = data.checklistCompleted;
            renderChecklist();
        } catch { showToast('Errore nel caricamento della checklist', 'error'); }
    }

    function toggleChecklistLock() {
        isChecklistUnlocked = !isChecklistUnlocked;
        if (isChecklistUnlocked) {
            lockIcon.classList.add('hidden'); unlockIcon.classList.remove('hidden'); addChecklistBtn.classList.remove('hidden');
            showToast('Modifiche checklist abilitate', 'success');
        } else {
            lockIcon.classList.remove('hidden'); unlockIcon.classList.add('hidden');
            addChecklistBtn.classList.add('hidden'); addChecklistForm.classList.add('hidden');
            showToast('Modifiche checklist bloccate', 'success');
        }
        renderChecklist();
    }

    async function saveChecklistItem() {
        const description = checklistInput.value.trim();
        if (!description) return;
        const points = Math.min(Math.max(parseInt(checklistPointsInput.value) || 5, 1), 50);
        saveChecklistBtn.disabled = true;
        try {
            const res = await fetch(`${API_URL}/checklist`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ description, isMultiple: checklistMultiple.checked, points }) });
            if (res.ok) { checklistInput.value = ''; checklistMultiple.checked = false; checklistPointsInput.value = '5'; addChecklistForm.classList.add('hidden'); await fetchChecklist(); showToast('Voce aggiunta', 'success'); }
        } catch { showToast("Errore durante l'aggiunta", 'error'); }
        finally { saveChecklistBtn.disabled = false; }
    }

    async function submitEditChecklist(e) {
        e.preventDefault();
        const newDesc = editChecklistInput.value.trim();
        if (!newDesc || !editingChecklistId) return;
        const points = editChecklistPointsInput ? parseInt(editChecklistPointsInput.value) || 5 : undefined;
        const btn = editChecklistForm.querySelector('button[type="submit"]'); btn.disabled = true; btn.textContent = 'Salvataggio...';
        try {
            const body = { description: newDesc, isMultiple: editChecklistMultiple.checked };
            if (points !== undefined) body.points = points;
            const res = await fetch(`${API_URL}/checklist/${editingChecklistId}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
            if (res.ok) { await fetchChecklist(); showToast('Voce modificata', 'success'); editChecklistModal.classList.add('hidden'); }
        } catch { showToast('Errore durante la modifica', 'error'); }
        finally { btn.disabled = false; btn.textContent = 'Salva Modifiche'; editingChecklistId = null; }
    }

    async function deleteChecklist(id) {
        if (!confirm("Eliminare questa voce dalla checklist?")) return;
        try { const res = await fetch(`${API_URL}/checklist/${id}`, { method: 'DELETE' }); if (res.ok) { fetchChecklist(); showToast('Voce rimossa', 'success'); } }
        catch { showToast('Errore durante la rimozione', 'error'); }
    }

    async function completeChecklistItem(id, description) {
        const item = checklistData.find(i => i.id === id);
        const points = item ? (item.points || 5) : 5;
        try {
            const res = await fetch(`${API_URL}/checklist/${id}/complete`, { method: 'POST' });
            if (res.ok) {
                const taskRes = await fetch(`${API_URL}/tasks`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ description, points, metadata: { sourceChecklistId: id } }) });
                const taskResult = await taskRes.json();
                await fetchTasks(); await fetchChecklist();
                taskList.scrollTop = taskList.scrollHeight;
                showToast('Completato e aggiunto ai lavori!', 'success');
                handleGamificationResult(taskResult.gamification);
            }
        } catch { showToast('Errore durante il completamento', 'error'); }
    }

    function renderChecklist() {
        checklistUl.innerHTML = '';
        const total = checklistData.length;
        const done = checklistData.filter(i => (checklistCompletedData[i.id] || 0) > 0).length;
        if (checklistCount) checklistCount.textContent = `${done}/${total}`;
        if (total === 0) { checklistUl.innerHTML = '<li class="checklist-item" style="justify-content:center;color:#8b949e;">Nessuna voce.</li>'; return; }
        checklistData.forEach(item => {
            const li = document.createElement('li');
            const c = checklistCompletedData[item.id] || 0;
            const strike = !item.isMultiple && c > 0;
            li.className = `checklist-item ${strike ? 'completed' : ''}`;
            let badge = item.isMultiple && c > 0 ? `<span class="completion-badge">x${c}</span>` : '';
            const ptsBadge = `<span class="checklist-points-badge">⭐${item.points || 5}</span>`;
            li.innerHTML = `<div class="checklist-content">${badge}<span class="checklist-desc">${item.description}</span></div><div class="task-actions">${ptsBadge}${isChecklistUnlocked ? `<button class="edit-btn" title="Modifica"><svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg></button><button class="delete-btn" title="Rimuovi"><svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg></button>` : `<button class="complete-btn" title="Completa" ${strike ? 'disabled' : ''}><svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg></button>`}</div>`;
            if (isChecklistUnlocked) {
                li.querySelector('.edit-btn').addEventListener('click', () => { editingChecklistId = item.id; editChecklistInput.value = item.description; editChecklistMultiple.checked = !!item.isMultiple; if (editChecklistPointsInput) editChecklistPointsInput.value = item.points || 5; editChecklistModal.classList.remove('hidden'); });
                li.querySelector('.delete-btn').addEventListener('click', () => deleteChecklist(item.id));
            } else {
                li.querySelector('.complete-btn').addEventListener('click', () => completeChecklistItem(item.id, item.description));
            }
            checklistUl.appendChild(li);
        });
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // ─── SAVED JOBS & GROUPS ──────────────────────────────────────────────────
    // ═══════════════════════════════════════════════════════════════════════════
    async function fetchSavedJobs() {
        try {
            const [jobsRes, groupsRes] = await Promise.all([
                fetch(`${API_URL}/saved-jobs`), fetch(`${API_URL}/groups`)
            ]);
            const jobsData = await jobsRes.json();
            savedJobsData = jobsData.savedJobs;
            savedJobsCompletedData = jobsData.savedJobsCompleted;
            groupsData = await groupsRes.json();
            renderSavedJobs();
        } catch { showToast('Errore nel caricamento lavori salvati', 'error'); }
    }

    function renderSavedJobs() {
        savedJobsContainer.innerHTML = '';
        const unassigned = savedJobsData.filter(j => j.groupId === 'unassigned').sort((a, b) => (a.order || 0) - (b.order || 0));
        if (unassigned.length > 0) {
            savedJobsContainer.appendChild(createGroupEl('unassigned', '⏳ In attesa di smistamento', unassigned, true));
        }
        groupsData.forEach(group => {
            const jobs = savedJobsData.filter(j => j.groupId === group.id).sort((a, b) => (a.order || 0) - (b.order || 0));
            savedJobsContainer.appendChild(createGroupEl(group.id, group.name, jobs, false));
        });
        if (unassigned.length === 0 && groupsData.length === 0) {
            savedJobsContainer.innerHTML = '<div class="sj-empty-msg">Nessun lavoro salvato.<br>Usa la checkbox "Salva Lavoro".</div>';
        }
    }

    function createGroupEl(gId, gName, jobs, alwaysOpen) {
        const div = document.createElement('div');
        div.className = `sj-group ${gId === 'unassigned' ? 'unassigned' : ''}`;
        const isOpen = alwaysOpen || openGroupId === gId;
        const addBtnHtml = (isSavedJobsUnlocked && gId !== 'unassigned') 
            ? `<button class="sj-add-to-group-btn icon-btn" title="Aggiungi lavoro al gruppo"><svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg></button>`
            : '';
        div.innerHTML = `<div class="sj-group-header"><div class="sj-group-header-left"><svg class="sj-group-chevron ${isOpen ? 'open' : ''}" width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg><span class="sj-group-name">${gName}</span><span class="sj-group-count">(${jobs.length})</span></div>${addBtnHtml}</div><div class="sj-group-body ${isOpen ? 'open' : ''}"><div class="sj-group-body-inner" data-group-id="${gId}"></div></div>`;
        if (!alwaysOpen) {
            div.querySelector('.sj-group-header').addEventListener('click', () => {
                openGroupId = openGroupId === gId ? null : gId;
                renderSavedJobs();
            });
        }
        const addBtn = div.querySelector('.sj-add-to-group-btn');
        if (addBtn) {
            addBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                addingJobToGroupId = gId;
                addJobToGroupInput.value = '';
                addJobToGroupModal.classList.remove('hidden');
                addJobToGroupInput.focus();
            });
        }
        const inner = div.querySelector('.sj-group-body-inner');
        if (jobs.length === 0) { inner.innerHTML = '<div class="sj-empty-msg">Nessun lavoro.</div>'; }
        else {
            jobs.forEach(job => inner.appendChild(createJobEl(job, gId)));
            setupDragDrop(inner);
        }
        return div;
    }

    function createJobEl(job, gId) {
        const el = document.createElement('div');
        el.className = 'sj-item'; el.dataset.jobId = job.id;
        if (isSavedJobsUnlocked) el.draggable = true;
        const c = savedJobsCompletedData[job.id] || 0;
        const badge = c > 0 ? `<span class="completion-badge">x${c}</span>` : '';
        const ptsBadge = `<span class="sj-points-badge">⭐${job.points || 5}</span>`;
        
        let dragHandle = '';
        if (isSavedJobsUnlocked) {
            dragHandle = `<svg class="sj-item-drag-handle" width="14" height="14" fill="currentColor" viewBox="0 0 24 24"><circle cx="9" cy="5" r="1.5"/><circle cx="15" cy="5" r="1.5"/><circle cx="9" cy="12" r="1.5"/><circle cx="15" cy="12" r="1.5"/><circle cx="9" cy="19" r="1.5"/><circle cx="15" cy="19" r="1.5"/></svg>`;
        }
        
        const actionsHtml = isSavedJobsUnlocked ? 
            `${gId === 'unassigned' ? `<button class="sj-move-btn edit-btn" title="Sposta"><svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"/></svg></button>` : ''}<button class="edit-btn" title="Modifica"><svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg></button><button class="delete-btn" title="Elimina"><svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg></button>` 
            : `<button class="complete-btn sj-complete-btn" title="Completa"><svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg></button>`;

        el.innerHTML = `<div class="sj-item-content">${dragHandle}${badge}<span class="sj-item-desc">${job.description}</span></div><div class="task-actions">${ptsBadge}${actionsHtml}</div>`;
        
        if (isSavedJobsUnlocked) {
            const moveBtn = el.querySelector('.sj-move-btn');
            if (moveBtn) moveBtn.addEventListener('click', () => openMoveModal(job));
            el.querySelector('.edit-btn').addEventListener('click', () => { editingSavedJobId = job.id; editSavedJobInput.value = job.description; if (editSavedJobPointsInput) editSavedJobPointsInput.value = job.points || 5; editSavedJobModal.classList.remove('hidden'); });
            el.querySelector('.delete-btn').addEventListener('click', () => deleteSavedJob(job.id));
        } else {
            el.querySelector('.sj-complete-btn').addEventListener('click', () => completeSavedJob(job.id, job.description));
        }
        return el;
    }

    // ─── Drag & Drop ──────────────────────────────────────────────────────────
    function setupDragDrop(container) {
        let draggedEl = null;
        container.addEventListener('dragstart', e => {
            draggedEl = e.target.closest('.sj-item'); if (draggedEl) draggedEl.classList.add('dragging');
        });
        container.addEventListener('dragend', () => {
            if (draggedEl) draggedEl.classList.remove('dragging');
            container.querySelectorAll('.sj-item').forEach(el => el.classList.remove('sj-item-drag-over'));
            draggedEl = null;
        });
        container.addEventListener('dragover', e => {
            e.preventDefault();
            container.querySelectorAll('.sj-item').forEach(el => el.classList.remove('sj-item-drag-over'));
            const after = getAfter(container, e.clientY);
            if (after) after.classList.add('sj-item-drag-over');
        });
        container.addEventListener('drop', async e => {
            e.preventDefault(); if (!draggedEl) return;
            const after = getAfter(container, e.clientY);
            if (after) container.insertBefore(draggedEl, after); else container.appendChild(draggedEl);
            container.querySelectorAll('.sj-item').forEach(el => el.classList.remove('sj-item-drag-over'));
            const ids = [...container.querySelectorAll('.sj-item')].map(el => el.dataset.jobId);
            try { await fetch(`${API_URL}/saved-jobs/reorder/batch`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ orderedIds: ids }) }); }
            catch { showToast('Errore nel salvataggio ordine', 'error'); }
        });
    }

    function getAfter(container, y) {
        const els = [...container.querySelectorAll('.sj-item:not(.dragging)')];
        return els.reduce((cl, ch) => {
            const box = ch.getBoundingClientRect();
            const off = y - box.top - box.height / 2;
            if (off < 0 && off > cl.offset) return { offset: off, element: ch };
            return cl;
        }, { offset: Number.NEGATIVE_INFINITY }).element;
    }

    async function completeSavedJob(id, description) {
        const job = savedJobsData.find(j => j.id === id);
        const points = job ? (job.points || 5) : 5;
        try {
            const res = await fetch(`${API_URL}/saved-jobs/${id}/complete`, { method: 'POST' });
            if (res.ok) {
                const taskRes = await fetch(`${API_URL}/tasks`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ description, points, metadata: { sourceSavedJobId: id } }) });
                const taskResult = await taskRes.json();
                await fetchTasks(); await fetchSavedJobs();
                taskList.scrollTop = taskList.scrollHeight;
                showToast('Lavoro completato e aggiunto!', 'success');
                handleGamificationResult(taskResult.gamification);
            }
        } catch { showToast('Errore', 'error'); }
    }

    async function deleteSavedJob(id) {
        if (!confirm('Eliminare questo lavoro salvato?')) return;
        try { await fetch(`${API_URL}/saved-jobs/${id}`, { method: 'DELETE' }); fetchSavedJobs(); showToast('Eliminato', 'success'); }
        catch { showToast('Errore', 'error'); }
    }

    function openMoveModal(job) {
        movingJobId = job.id;
        moveSavedJobDesc.value = job.description;
        moveSavedJobGroup.innerHTML = groupsData.length > 0
            ? groupsData.map(g => `<option value="${g.id}">${g.name}</option>`).join('')
            : '<option value="" disabled>Crea prima un gruppo</option>';
        moveSavedJobModal.classList.remove('hidden');
    }

    async function submitMoveSavedJob(e) {
        e.preventDefault();
        if (!moveSavedJobGroup.value || !movingJobId) return;
        try {
            await fetch(`${API_URL}/saved-jobs/${movingJobId}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ groupId: moveSavedJobGroup.value }) });
            await fetchSavedJobs(); showToast('Spostato', 'success'); moveSavedJobModal.classList.add('hidden');
        } catch { showToast('Errore', 'error'); }
        finally { movingJobId = null; }
    }

    async function submitEditSavedJob(e) {
        e.preventDefault();
        const desc = editSavedJobInput.value.trim();
        if (!desc || !editingSavedJobId) return;
        const points = editSavedJobPointsInput ? parseInt(editSavedJobPointsInput.value) || 5 : undefined;
        const btn = editSavedJobForm.querySelector('button[type="submit"]'); btn.disabled = true;
        try {
            const body = { description: desc };
            if (points !== undefined) body.points = points;
            await fetch(`${API_URL}/saved-jobs/${editingSavedJobId}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
            await fetchSavedJobs(); await fetchTasks(); showToast('Modificato (task di oggi aggiornati)', 'success'); editSavedJobModal.classList.add('hidden');
        } catch { showToast('Errore', 'error'); }
        finally { btn.disabled = false; editingSavedJobId = null; }
    }

    async function submitAddJobToGroup(e) {
        e.preventDefault();
        const desc = addJobToGroupInput.value.trim();
        if (!desc || !addingJobToGroupId) return;
        const points = addJobToGroupPointsInput ? parseInt(addJobToGroupPointsInput.value) || 5 : 5;
        const btn = addJobToGroupForm.querySelector('button[type="submit"]');
        btn.disabled = true; btn.textContent = 'Salvataggio...';
        try {
            const res = await fetch(`${API_URL}/saved-jobs`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ description: desc, groupId: addingJobToGroupId, points })
            });
            if (res.ok) {
                await fetchSavedJobs();
                showToast('Lavoro aggiunto al gruppo!', 'success');
                addJobToGroupModal.classList.add('hidden');
                addJobToGroupPointsInput.value = '5';
            } else throw new Error();
        } catch { showToast('Errore durante il salvataggio', 'error'); }
        finally { btn.disabled = false; btn.textContent = 'Aggiungi Lavoro'; addingJobToGroupId = null; }
    }

    // ─── Group Settings ───────────────────────────────────────────────────────
    function openGroupSettings() { groupSettingsModal.classList.remove('hidden'); renderGroupList(); }

    function renderGroupList() {
        groupListUl.innerHTML = '';
        if (groupsData.length === 0) { groupListUl.innerHTML = '<li style="color:#8b949e;text-align:center;padding:1rem;">Nessun gruppo.</li>'; return; }
        groupsData.forEach(g => {
            const li = document.createElement('li'); li.className = 'group-li';
            li.innerHTML = `<span>${g.name}</span><div class="group-li-actions"><button class="edit-btn" title="Rinomina"><svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg></button><button class="delete-btn" title="Elimina"><svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg></button></div>`;
            li.querySelector('.edit-btn').addEventListener('click', async () => {
                const n = prompt('Nuovo nome:', g.name);
                if (n && n.trim()) { await fetch(`${API_URL}/groups/${g.id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: n.trim() }) }); await fetchSavedJobs(); renderGroupList(); showToast('Rinominato', 'success'); }
            });
            li.querySelector('.delete-btn').addEventListener('click', async () => {
                if (!confirm(`Eliminare "${g.name}"? I lavori torneranno in attesa.`)) return;
                await fetch(`${API_URL}/groups/${g.id}`, { method: 'DELETE' }); await fetchSavedJobs(); renderGroupList(); showToast('Eliminato', 'success');
            });
            groupListUl.appendChild(li);
        });
    }

    async function addGroup() {
        const name = newGroupInput.value.trim(); if (!name) return;
        try { await fetch(`${API_URL}/groups`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name }) }); newGroupInput.value = ''; await fetchSavedJobs(); renderGroupList(); showToast('Gruppo creato', 'success'); }
        catch { showToast('Errore', 'error'); }
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // ─── CRON MANAGEMENT ──────────────────────────────────────────────────────
    // ═══════════════════════════════════════════════════════════════════════════
    async function openCronModal() {
        cronModal.classList.remove('hidden');
        try {
            const res = await fetch(`${API_URL}/cron`);
            const data = await res.json();
            cronActionSelect.innerHTML = data.availableActions.map(a => `<option value="${a.id}">${a.label}</option>`).join('');
            renderCronList(data.cronJobs);
        } catch { showToast('Errore', 'error'); }
    }

    function renderCronList(list) {
        cronListUl.innerHTML = '';
        if (!list || list.length === 0) { cronListUl.innerHTML = '<li style="color:#8b949e;text-align:center;padding:1rem;">Nessun cron configurato.</li>'; return; }
        list.forEach(cj => {
            const li = document.createElement('li'); li.className = 'cron-li';
            li.innerHTML = `<div class="cron-li-info"><span class="cron-li-label">${cj.label}</span><span class="cron-li-expression">${cj.expression}</span><span class="cron-li-action">${cj.action.replace(/_/g, ' ')}</span></div><div class="cron-li-actions"><button class="cron-toggle-btn ${cj.enabled ? '' : 'disabled'}">${cj.enabled ? 'ON' : 'OFF'}</button><button class="delete-btn" title="Elimina"><svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg></button></div>`;
            li.querySelector('.cron-toggle-btn').addEventListener('click', async () => {
                await fetch(`${API_URL}/cron/${cj.id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ enabled: !cj.enabled }) });
                openCronModal(); showToast(cj.enabled ? 'Disabilitato' : 'Abilitato', 'success');
            });
            li.querySelector('.delete-btn').addEventListener('click', async () => {
                if (!confirm(`Eliminare "${cj.label}"?`)) return;
                await fetch(`${API_URL}/cron/${cj.id}`, { method: 'DELETE' }); openCronModal(); showToast('Eliminato', 'success');
            });
            cronListUl.appendChild(li);
        });
    }

    async function addCronJob() {
        const label = cronLabelInput.value.trim(), expr = cronExpressionInput.value.trim(), action = cronActionSelect.value;
        if (!label || !expr || !action) { showToast('Compila tutti i campi', 'error'); return; }
        addCronBtn.disabled = true;
        try {
            const res = await fetch(`${API_URL}/cron`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ label, expression: expr, action, enabled: true }) });
            if (res.ok) { cronLabelInput.value = ''; cronExpressionInput.value = ''; cronTimeInput.value = ''; openCronModal(); showToast('Cron creato', 'success'); }
            else { const d = await res.json(); showToast(d.error || 'Errore', 'error'); }
        } catch { showToast('Errore', 'error'); }
        finally { addCronBtn.disabled = false; }
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // ─── TODO LIST ────────────────────────────────────────────────────────────
    // ═══════════════════════════════════════════════════════════════════════════
    function toggleChecklistCollapse() {
        isChecklistCollapsed = !isChecklistCollapsed;
        if (isChecklistCollapsed) {
            collapseChecklistIcon.classList.add('hidden');
            expandChecklistIcon.classList.remove('hidden');
            checklistContentWrapper.classList.add('hidden');
        } else {
            collapseChecklistIcon.classList.remove('hidden');
            expandChecklistIcon.classList.add('hidden');
            checklistContentWrapper.classList.remove('hidden');
        }
    }

    function toggleTodoCollapse() {
        isTodoCollapsed = !isTodoCollapsed;
        if (isTodoCollapsed) {
            collapseTodoIcon.classList.add('hidden');
            expandTodoIcon.classList.remove('hidden');
            todoContentWrapper.classList.add('hidden');
        } else {
            collapseTodoIcon.classList.remove('hidden');
            expandTodoIcon.classList.add('hidden');
            todoContentWrapper.classList.remove('hidden');
        }
    }

    function toggleTodoLock() {
        isTodoUnlocked = !isTodoUnlocked;
        if (isTodoUnlocked) {
            todoLockIcon.classList.add('hidden'); todoUnlockIcon.classList.remove('hidden'); addTodoForm.classList.remove('hidden');
            showToast('Modifiche To Do abilitate', 'success');
        } else {
            todoLockIcon.classList.remove('hidden'); todoUnlockIcon.classList.add('hidden'); addTodoForm.classList.add('hidden');
            showToast('Modifiche To Do bloccate', 'success');
        }
        renderTodos();
    }

    async function fetchTodos() {
        try {
            const res = await fetch(`${API_URL}/todos`);
            todoData = await res.json();
            renderTodos();
        } catch { showToast('Errore nel caricamento dei To Do', 'error'); }
    }

    async function saveTodoItem() {
        const description = todoInput.value.trim();
        if (!description) return;
        const points = Math.min(Math.max(parseInt(todoPointsInput.value) || 5, 1), 50);
        saveTodoBtn.disabled = true;
        try {
            const res = await fetch(`${API_URL}/todos`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ description, points }) });
            if (res.ok) { todoInput.value = ''; todoPointsInput.value = '5'; await fetchTodos(); showToast('Voce aggiunta', 'success'); }
        } catch { showToast("Errore durante l'aggiunta", 'error'); }
        finally { saveTodoBtn.disabled = false; }
    }

    async function submitEditTodo(e) {
        e.preventDefault();
        const newDesc = editTodoInput.value.trim();
        if (!newDesc || !editingTodoId) return;
        const points = editTodoPointsInput ? parseInt(editTodoPointsInput.value) || 5 : undefined;
        const btn = editTodoForm.querySelector('button[type="submit"]'); btn.disabled = true; btn.textContent = 'Salvataggio...';
        try {
            const body = { description: newDesc };
            if (points !== undefined) body.points = points;
            const res = await fetch(`${API_URL}/todos/${editingTodoId}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
            if (res.ok) { await fetchTodos(); showToast('Voce modificata', 'success'); editTodoModal.classList.add('hidden'); }
        } catch { showToast('Errore durante la modifica', 'error'); }
        finally { btn.disabled = false; btn.textContent = 'Salva Modifiche'; editingTodoId = null; }
    }

    async function deleteTodo(id) {
        if (!confirm("Eliminare questa voce dalla Todo List?")) return;
        try { const res = await fetch(`${API_URL}/todos/${id}`, { method: 'DELETE' }); if (res.ok) { fetchTodos(); showToast('Voce rimossa', 'success'); } }
        catch { showToast('Errore durante la rimozione', 'error'); }
    }

    async function completeTodo(id) {
        try {
            const res = await fetch(`${API_URL}/todos/${id}/complete`, { method: 'POST' });
            if (res.ok) {
                const result = await res.json();
                const todoObj = result.todo;
                const taskRes = await fetch(`${API_URL}/tasks`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ description: todoObj.description, points: todoObj.points, metadata: { sourceTodoObj: todoObj } }) });
                const taskResult = await taskRes.json();
                await fetchTodos(); await fetchTasks();
                taskList.scrollTop = taskList.scrollHeight;
                showToast('Completato e aggiunto ai lavori!', 'success');
                handleGamificationResult(taskResult.gamification);
            }
        } catch { showToast('Errore durante il completamento', 'error'); }
    }

    function renderTodos() {
        if (!todoUl) return;
        todoUl.innerHTML = '';
        if (todoCount) todoCount.textContent = `${todoData.length}`;
        
        // Hide form on load if locked
        if (!isTodoUnlocked && addTodoForm) {
            addTodoForm.classList.add('hidden');
        }

        if (todoData.length === 0) { todoUl.innerHTML = '<li class="checklist-item" style="justify-content:center;color:#8b949e;">Nessuna task da fare.</li>'; return; }
        
        todoData.forEach(item => {
            const li = document.createElement('li');
            li.className = `checklist-item`;
            const ptsBadge = `<span class="checklist-points-badge">⭐${item.points || 5}</span>`;
            
            li.innerHTML = `<div class="checklist-content"><span class="checklist-desc">${item.description}</span></div><div class="task-actions">${ptsBadge}${isTodoUnlocked ? `<button class="edit-btn" title="Modifica"><svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg></button><button class="delete-btn" title="Rimuovi"><svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg></button>` : `<button class="complete-btn" title="Completa"><svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg></button>`}</div>`;
            
            if (isTodoUnlocked) {
                li.querySelector('.edit-btn').addEventListener('click', () => { editingTodoId = item.id; editTodoInput.value = item.description; if (editTodoPointsInput) editTodoPointsInput.value = item.points || 5; editTodoModal.classList.remove('hidden'); });
                li.querySelector('.delete-btn').addEventListener('click', () => deleteTodo(item.id));
            } else {
                li.querySelector('.complete-btn').addEventListener('click', () => completeTodo(item.id));
            }
            
            todoUl.appendChild(li);
        });
    }

});
