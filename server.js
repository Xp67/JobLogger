const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const nodemailer = require('nodemailer');
const cron = require('node-cron');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'data.json');

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ─── Data Helpers ─────────────────────────────────────────────────────────────
function readData() {
    if (!fs.existsSync(DATA_FILE)) {
        return { tasks: [], history: [], checklist: [], checklistCompleted: {}, groups: [], savedJobs: [], savedJobsCompleted: {}, cronJobs: [], gamification: { playerName: 'Player', totalXP: 0, level: 1, dailyPoints: 0, dailyPointsMax: 200 }, todoList: [] };
    }
    const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
    if (!data.history) data.history = [];
    if (!data.checklist) data.checklist = [];
    if (!data.checklistCompleted) data.checklistCompleted = {};
    if (!data.groups) data.groups = [];
    if (!data.savedJobs) data.savedJobs = [];
    if (!data.savedJobsCompleted) data.savedJobsCompleted = {};
    if (!data.cronJobs) data.cronJobs = [];
    if (!data.gamification) data.gamification = { playerName: 'Player', totalXP: 0, level: 1, dailyPoints: 0, dailyPointsMax: 200 };
    if (!data.todoList) data.todoList = [];
    return data;
}

function writeData(data) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

// ─── Gamification Helpers ─────────────────────────────────────────────────────
function calculateLevelInfo(totalXP) {
    let level = 1;
    let accumulated = 0;
    let a = 13, b = 21;
    while (accumulated + a <= totalXP) {
        accumulated += a;
        level++;
        [a, b] = [b, a + b];
    }
    return { level, currentLevelXP: totalXP - accumulated, nextLevelXP: a, totalXP };
}

function addGamificationPoints(data, points) {
    if (!points || points <= 0) return { leveledUp: false, dailyComplete: false };
    const oldLevel = calculateLevelInfo(data.gamification.totalXP).level;
    const oldDaily = data.gamification.dailyPoints;
    data.gamification.totalXP += points;
    data.gamification.dailyPoints += points;
    const newInfo = calculateLevelInfo(data.gamification.totalXP);
    data.gamification.level = newInfo.level;
    const dailyComplete = oldDaily < data.gamification.dailyPointsMax && data.gamification.dailyPoints >= data.gamification.dailyPointsMax;
    return { leveledUp: newInfo.level > oldLevel, newLevel: newInfo.level, dailyComplete };
}

function subtractGamificationPoints(data, points) {
    if (!points || points <= 0) return;
    data.gamification.totalXP = Math.max(0, data.gamification.totalXP - points);
    data.gamification.dailyPoints = Math.max(0, data.gamification.dailyPoints - points);
    data.gamification.level = calculateLevelInfo(data.gamification.totalXP).level;
}

function getSettings() {
    const envPath = path.join(__dirname, '.env');
    let settings = {
        SMTP_HOST: process.env.SMTP_HOST || '',
        SMTP_PORT: process.env.SMTP_PORT || '',
        SMTP_SECURE: process.env.SMTP_SECURE || '',
        SMTP_USER: process.env.SMTP_USER || '',
        SMTP_PASS: process.env.SMTP_PASS || '',
        SENDER_NAME: process.env.SENDER_NAME || '',
        RECEIVER_EMAILS: process.env.RECEIVER_EMAILS || ''
    };
    if (fs.existsSync(envPath)) {
        const content = fs.readFileSync(envPath, 'utf8');
        content.split('\n').forEach(line => {
            const [key, ...rest] = line.split('=');
            if (key && settings.hasOwnProperty(key.trim())) {
                settings[key.trim()] = rest.join('=').trim();
            }
        });
    }
    return settings;
}

// ─── Task Event Hook ──────────────────────────────────────────────────────────
function handleTaskEvent(eventType, task, data) {
    if (eventType === 'deleted') {
        // Decrement checklist counter
        if (task.metadata && task.metadata.sourceChecklistId) {
            const sourceId = task.metadata.sourceChecklistId;
            if (data.checklistCompleted && data.checklistCompleted[sourceId] > 0) {
                data.checklistCompleted[sourceId] -= 1;
            }
        }
        // Decrement saved jobs counter
        if (task.metadata && task.metadata.sourceSavedJobId) {
            const sourceId = task.metadata.sourceSavedJobId;
            if (data.savedJobsCompleted && data.savedJobsCompleted[sourceId] > 0) {
                data.savedJobsCompleted[sourceId] -= 1;
            }
        }
        // Subtract gamification points
        subtractGamificationPoints(data, task.points || 0);

        // Restore Todo logic
        if (task.metadata && task.metadata.sourceTodoObj) {
            data.todoList.push(task.metadata.sourceTodoObj);
        }
    }
}

// ─── ACTION REGISTRY (Extensible Cron Actions) ───────────────────────────────
const ACTION_REGISTRY = {
    send_report: async () => {
        console.log('[CRON ACTION] Esecuzione: send_report');
        const data = readData();
        if (data.tasks.length === 0) {
            console.log('[CRON] Nessun task da inviare, skip.');
            return;
        }

        const settings = getSettings();
        const transporter = nodemailer.createTransport({
            host: settings.SMTP_HOST,
            port: settings.SMTP_PORT,
            secure: settings.SMTP_SECURE === 'true',
            auth: { user: settings.SMTP_USER, pass: settings.SMTP_PASS },
        });

        const oldestTs = Math.min(...data.tasks.map(t => parseInt(t.id)));
        const today = new Date(oldestTs).toLocaleDateString('it-IT', { timeZone: 'Europe/Rome' });

        let emailHtml = `
            <div style="font-family: Arial, sans-serif; color: #333;">
                <h2>Report Giornaliero Lavori - ${today}</h2>
                <p>Ecco il riepilogo dei lavori svolti in data odierna:</p>
                <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
                    <thead>
                        <tr style="background-color: #f4f4f4;">
                            <th style="padding: 10px; border: 1px solid #ddd; text-align: left;">Orario</th>
                            <th style="padding: 10px; border: 1px solid #ddd; text-align: left;">Descrizione Lavoro</th>
                        </tr>
                    </thead>
                    <tbody>
        `;

        data.tasks.forEach(task => {
            emailHtml += `
                <tr>
                    <td style="padding: 10px; border: 1px solid #ddd;">${task.time}</td>
                    <td style="padding: 10px; border: 1px solid #ddd;">${task.description}</td>
                </tr>
            `;
        });

        emailHtml += `
                    </tbody>
                </table>
                <p style="margin-top: 30px; font-size: 12px; color: #777;">
                    Email inviata automaticamente da JobLogger.
                </p>
            </div>
        `;

        await transporter.sendMail({
            from: `"${settings.SENDER_NAME}" <${settings.SMTP_USER}>`,
            to: settings.RECEIVER_EMAILS,
            subject: `📌 Report Lavori Svolti - ${today} (Automatico)`,
            html: emailHtml,
        });

        const historyEntry = {
            id: Date.now().toString(),
            date: today,
            tasks: data.tasks.map(t => { 
                const modifiedTask = { ...t };
                if (modifiedTask.metadata && modifiedTask.metadata.sourceTodoObj) {
                    delete modifiedTask.metadata.sourceTodoObj;
                }
                return modifiedTask;
            })
        };
        data.history.push(historyEntry);
        data.tasks = [];
        data.checklistCompleted = {};
        data.savedJobsCompleted = {};
        data.gamification.dailyPoints = 0;
        writeData(data);

        console.log(`[CRON] Report inviato automaticamente per il ${today}.`);
    },
    // ── Future actions go here ──
    // example_action: async () => { console.log('Example future action'); },
};

function getAvailableActions() {
    return Object.keys(ACTION_REGISTRY).map(key => ({
        id: key,
        label: key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())
    }));
}

// ─── Dynamic Cron Management ─────────────────────────────────────────────────
const activeCronTasks = {}; // { cronJobId: cronTaskInstance }

function startCronJob(cronJob) {
    if (activeCronTasks[cronJob.id]) {
        activeCronTasks[cronJob.id].stop();
        delete activeCronTasks[cronJob.id];
    }

    if (!cronJob.enabled) return;

    if (!cron.validate(cronJob.expression)) {
        console.error(`[CRON] Espressione non valida per "${cronJob.label}": ${cronJob.expression}`);
        return;
    }

    const actionFn = ACTION_REGISTRY[cronJob.action];
    if (!actionFn) {
        console.error(`[CRON] Azione non trovata: ${cronJob.action}`);
        return;
    }

    const task = cron.schedule(cronJob.expression, async () => {
        console.log(`[CRON] Esecuzione "${cronJob.label}" (${cronJob.expression})...`);
        try {
            await actionFn();
        } catch (error) {
            console.error(`[CRON] Errore in "${cronJob.label}":`, error.message);
        }
    }, { timezone: 'Europe/Rome' });

    activeCronTasks[cronJob.id] = task;
    console.log(`[CRON] Avviato: "${cronJob.label}" → ${cronJob.expression} → ${cronJob.action}`);
}

function stopCronJob(cronJobId) {
    if (activeCronTasks[cronJobId]) {
        activeCronTasks[cronJobId].stop();
        delete activeCronTasks[cronJobId];
    }
}

function loadAllCronJobs() {
    // Stop all existing
    Object.keys(activeCronTasks).forEach(id => stopCronJob(id));

    const data = readData();
    data.cronJobs.forEach(cj => startCronJob(cj));
    console.log(`[CRON] Caricati ${data.cronJobs.length} cron job(s).`);
}

// ═══════════════════════════════════════════════════════════════════════════════
// ─── API ROUTES ───────────────────────────────────────────────────────────────
// ═══════════════════════════════════════════════════════════════════════════════

// ─── Tasks ────────────────────────────────────────────────────────────────────
app.get('/api/tasks', (req, res) => {
    const data = readData();
    // Ordina per orario prima di restituire
    data.tasks.sort((a, b) => {
        if (!a.time || !b.time) return 0;
        return a.time.localeCompare(b.time);
    });
    res.json(data.tasks);
});

app.post('/api/tasks', (req, res) => {
    const data = readData();
    const points = Math.min(Math.max(parseInt(req.body.points) || 5, 1), 50);
    const newTask = {
        id: Date.now().toString(),
        description: req.body.description,
        time: new Date().toLocaleTimeString('it-IT', { timeZone: 'Europe/Rome', hour: '2-digit', minute: '2-digit' }),
        points: points,
        metadata: req.body.metadata || {}
    };
    data.tasks.push(newTask);
    const gamResult = addGamificationPoints(data, points);
    writeData(data);
    res.json({ ...newTask, gamification: gamResult });
});

app.delete('/api/tasks/:id', (req, res) => {
    const data = readData();
    const taskToDelete = data.tasks.find(t => t.id === req.params.id);
    if (taskToDelete) {
        handleTaskEvent('deleted', taskToDelete, data);
        data.tasks = data.tasks.filter(t => t.id !== req.params.id);
        writeData(data);
    }
    res.json({ success: true });
});

app.put('/api/tasks/:id', (req, res) => {
    const data = readData();
    const taskIndex = data.tasks.findIndex(t => t.id === req.params.id);
    if (taskIndex !== -1) {
        if (req.body.description !== undefined) data.tasks[taskIndex].description = req.body.description;
        if (req.body.time !== undefined) data.tasks[taskIndex].time = req.body.time;
        // Riordina per orario dopo la modifica
        data.tasks.sort((a, b) => {
            if (!a.time || !b.time) return 0;
            return a.time.localeCompare(b.time);
        });
        writeData(data);
        res.json({ success: true, task: data.tasks.find(t => t.id === req.params.id) });
    } else {
        res.status(404).json({ error: "Task non trovata" });
    }
});

// ─── Send Email ───────────────────────────────────────────────────────────────
app.post('/api/send-email', async (req, res) => {
    try {
        const data = readData();
        if (data.tasks.length === 0) {
            return res.status(400).json({ error: "Nessun task da inviare." });
        }

        const settings = getSettings();
        const transporter = nodemailer.createTransport({
            host: settings.SMTP_HOST,
            port: settings.SMTP_PORT,
            secure: settings.SMTP_SECURE === 'true',
            auth: { user: settings.SMTP_USER, pass: settings.SMTP_PASS },
        });

        const oldestTs = Math.min(...data.tasks.map(t => parseInt(t.id)));
        const today = new Date(oldestTs).toLocaleDateString('it-IT', { timeZone: 'Europe/Rome' });

        let emailHtml = `
            <div style="font-family: Arial, sans-serif; color: #333;">
                <h2>Report Giornaliero Lavori - ${today}</h2>
                <p>Ecco il riepilogo dei lavori svolti in data odierna:</p>
                <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
                    <thead>
                        <tr style="background-color: #f4f4f4;">
                            <th style="padding: 10px; border: 1px solid #ddd; text-align: left;">Orario</th>
                            <th style="padding: 10px; border: 1px solid #ddd; text-align: left;">Descrizione Lavoro</th>
                        </tr>
                    </thead>
                    <tbody>
        `;

        data.tasks.forEach(task => {
            emailHtml += `
                <tr>
                    <td style="padding: 10px; border: 1px solid #ddd;">${task.time}</td>
                    <td style="padding: 10px; border: 1px solid #ddd;">${task.description}</td>
                </tr>
            `;
        });

        emailHtml += `
                    </tbody>
                </table>
                <p style="margin-top: 30px; font-size: 12px; color: #777;">
                    Email generata automaticamente da JobLogger.
                </p>
            </div>
        `;

        const info = await transporter.sendMail({
            from: `"${settings.SENDER_NAME}" <${settings.SMTP_USER}>`,
            to: settings.RECEIVER_EMAILS,
            subject: `📌 Report Lavori Svolti - ${today}`,
            html: emailHtml,
        });

        const historyEntry = {
            id: Date.now().toString(),
            date: today,
            tasks: data.tasks.map(t => { 
                const modifiedTask = { ...t };
                if (modifiedTask.metadata && modifiedTask.metadata.sourceTodoObj) {
                    delete modifiedTask.metadata.sourceTodoObj;
                }
                return modifiedTask;
            })
        };
        data.history.push(historyEntry);
        data.tasks = [];
        data.checklistCompleted = {};
        data.savedJobsCompleted = {};
        data.gamification.dailyPoints = 0;
        writeData(data);

        res.json({ success: true, message: "Email inviata con successo e lista svuotata!", info: info.messageId });
    } catch (error) {
        console.error("Errore invio email:", error);
        res.status(500).json({ error: "Errore durante l'invio dell'email: " + error.message });
    }
});

// ─── History ──────────────────────────────────────────────────────────────────
app.get('/api/history', (req, res) => {
    const data = readData();
    res.json([...(data.history || [])].reverse());
});

app.post('/api/history/:id/resend', async (req, res) => {
    try {
        const data = readData();
        const historyEntry = data.history.find(h => h.id === req.params.id);
        if (!historyEntry) {
            return res.status(404).json({ error: "Storico non trovato." });
        }

        const settings = getSettings();
        const transporter = nodemailer.createTransport({
            host: settings.SMTP_HOST,
            port: settings.SMTP_PORT,
            secure: settings.SMTP_SECURE === 'true',
            auth: { user: settings.SMTP_USER, pass: settings.SMTP_PASS },
        });

        const today = historyEntry.date;
        let emailHtml = `
            <div style="font-family: Arial, sans-serif; color: #333;">
                <h2>Report Giornaliero Lavori - ${today} (Re-inoltrato)</h2>
                <p>Ecco il riepilogo dei lavori svolti in data ${today}:</p>
                <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
                    <thead>
                        <tr style="background-color: #f4f4f4;">
                            <th style="padding: 10px; border: 1px solid #ddd; text-align: left;">Orario</th>
                            <th style="padding: 10px; border: 1px solid #ddd; text-align: left;">Descrizione Lavoro</th>
                        </tr>
                    </thead>
                    <tbody>
        `;

        historyEntry.tasks.forEach(task => {
            emailHtml += `
                <tr>
                    <td style="padding: 10px; border: 1px solid #ddd;">${task.time}</td>
                    <td style="padding: 10px; border: 1px solid #ddd;">${task.description}</td>
                </tr>
            `;
        });

        emailHtml += `
                    </tbody>
                </table>
                <p style="margin-top: 30px; font-size: 12px; color: #777;">
                    Email generata automaticamente da JobLogger.
                </p>
            </div>
        `;

        await transporter.sendMail({
            from: `"${settings.SENDER_NAME}" <${settings.SMTP_USER}>`,
            to: settings.RECEIVER_EMAILS,
            subject: `📌 Report Lavori Svolti - ${today} (Re-inoltrato)`,
            html: emailHtml,
        });

        res.json({ success: true, message: "Email reinviata con successo!" });
    } catch (error) {
        console.error("Errore reinvio email:", error);
        res.status(500).json({ error: "Errore durante il reinvio dell'email: " + error.message });
    }
});

// ─── Settings ─────────────────────────────────────────────────────────────────
app.get('/api/settings', (req, res) => {
    try {
        const settings = getSettings();
        if (settings.SMTP_PASS) {
            settings.SMTP_PASS = '********'; // Offusca la password inviata al frontend
        }
        res.json(settings);
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

app.post('/api/settings', (req, res) => {
    try {
        const newSettings = req.body;
        const envPath = path.join(__dirname, '.env');

        let envLines = [];
        if (fs.existsSync(envPath)) {
            envLines = fs.readFileSync(envPath, 'utf8').split('\n');
        }

        const keysToUpdate = ['SMTP_HOST', 'SMTP_PORT', 'SMTP_SECURE', 'SMTP_USER', 'SMTP_PASS', 'SENDER_NAME', 'RECEIVER_EMAILS'];

        for (const key of keysToUpdate) {
            if (newSettings[key] !== undefined) {
                // Se la password è quella finta, non sovrascriverla nel .env
                if (key === 'SMTP_PASS' && newSettings[key] === '********') {
                    continue;
                }
                process.env[key] = newSettings[key];
                const lineIndex = envLines.findIndex(l => l.startsWith(`${key}=`));
                if (lineIndex !== -1) {
                    envLines[lineIndex] = `${key}=${newSettings[key]}`;
                } else {
                    envLines.push(`${key}=${newSettings[key]}`);
                }
            }
        }

        fs.writeFileSync(envPath, envLines.filter(l => l.trim() !== '').join('\n') + '\n');
        res.json({ success: true });
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

// ─── Checklist ────────────────────────────────────────────────────────────────
app.get('/api/checklist', (req, res) => {
    const data = readData();
    res.json({ checklist: data.checklist, checklistCompleted: data.checklistCompleted });
});

app.post('/api/checklist', (req, res) => {
    const data = readData();
    const newItem = {
        id: Date.now().toString(),
        description: req.body.description,
        isMultiple: req.body.isMultiple || false,
        points: Math.min(Math.max(parseInt(req.body.points) || 5, 1), 50)
    };
    data.checklist.push(newItem);
    writeData(data);
    res.json(newItem);
});

app.put('/api/checklist/:id', (req, res) => {
    const data = readData();
    const itemIndex = data.checklist.findIndex(t => t.id === req.params.id);
    if (itemIndex !== -1) {
        if (req.body.description !== undefined) data.checklist[itemIndex].description = req.body.description;
        if (req.body.isMultiple !== undefined) data.checklist[itemIndex].isMultiple = req.body.isMultiple;
        if (req.body.points !== undefined) data.checklist[itemIndex].points = Math.min(Math.max(parseInt(req.body.points) || 5, 1), 50);
        writeData(data);
        res.json({ success: true, item: data.checklist[itemIndex] });
    } else {
        res.status(404).json({ error: "Voce non trovata" });
    }
});

app.delete('/api/checklist/:id', (req, res) => {
    const data = readData();
    data.checklist = data.checklist.filter(t => t.id !== req.params.id);
    delete data.checklistCompleted[req.params.id];
    writeData(data);
    res.json({ success: true });
});

app.post('/api/checklist/:id/complete', (req, res) => {
    const data = readData();
    const id = req.params.id;
    const item = data.checklist.find(t => t.id === id);
    if (!item) {
        return res.status(404).json({ error: "Voce non trovata" });
    }
    if (!data.checklistCompleted[id]) {
        data.checklistCompleted[id] = 0;
    }
    data.checklistCompleted[id] += 1;
    writeData(data);
    res.json({ success: true, count: data.checklistCompleted[id] });
});

// ═══════════════════════════════════════════════════════════════════════════════
// ─── GROUPS (CRUD) ────────────────────────────────────────────────────────────
// ═══════════════════════════════════════════════════════════════════════════════

app.get('/api/groups', (req, res) => {
    const data = readData();
    res.json(data.groups);
});

app.post('/api/groups', (req, res) => {
    const data = readData();
    const newGroup = {
        id: Date.now().toString(),
        name: req.body.name
    };
    data.groups.push(newGroup);
    writeData(data);
    res.json(newGroup);
});

app.put('/api/groups/:id', (req, res) => {
    const data = readData();
    const idx = data.groups.findIndex(g => g.id === req.params.id);
    if (idx !== -1) {
        data.groups[idx].name = req.body.name;
        writeData(data);
        res.json({ success: true, group: data.groups[idx] });
    } else {
        res.status(404).json({ error: "Gruppo non trovato" });
    }
});

app.delete('/api/groups/:id', (req, res) => {
    const data = readData();
    data.groups = data.groups.filter(g => g.id !== req.params.id);
    // Move all saved jobs from this group to unassigned
    data.savedJobs.forEach(sj => {
        if (sj.groupId === req.params.id) {
            sj.groupId = 'unassigned';
        }
    });
    writeData(data);
    res.json({ success: true });
});

// ═══════════════════════════════════════════════════════════════════════════════
// ─── SAVED JOBS (CRUD) ───────────────────────────────────────────────────────
// ═══════════════════════════════════════════════════════════════════════════════

app.get('/api/saved-jobs', (req, res) => {
    const data = readData();
    res.json({ savedJobs: data.savedJobs, savedJobsCompleted: data.savedJobsCompleted });
});

app.post('/api/saved-jobs', (req, res) => {
    const data = readData();
    const maxOrder = data.savedJobs
        .filter(sj => sj.groupId === (req.body.groupId || 'unassigned'))
        .reduce((max, sj) => Math.max(max, sj.order || 0), -1);
    const newJob = {
        id: Date.now().toString(),
        description: req.body.description,
        groupId: req.body.groupId || 'unassigned',
        order: maxOrder + 1,
        points: Math.min(Math.max(parseInt(req.body.points) || 5, 1), 50)
    };
    data.savedJobs.push(newJob);
    writeData(data);
    res.json(newJob);
});

app.put('/api/saved-jobs/:id', (req, res) => {
    const data = readData();
    const idx = data.savedJobs.findIndex(sj => sj.id === req.params.id);
    if (idx === -1) {
        return res.status(404).json({ error: "Lavoro salvato non trovato" });
    }

    const oldDescription = data.savedJobs[idx].description;

    if (req.body.description !== undefined) {
        data.savedJobs[idx].description = req.body.description;

        // Cascade update: update today's tasks that match old description
        if (oldDescription !== req.body.description) {
            data.tasks.forEach(task => {
                if (task.description === oldDescription) {
                    task.description = req.body.description;
                }
            });
        }
    }
    if (req.body.groupId !== undefined) {
        data.savedJobs[idx].groupId = req.body.groupId;
    }
    if (req.body.points !== undefined) {
        data.savedJobs[idx].points = Math.min(Math.max(parseInt(req.body.points) || 5, 1), 50);
    }

    writeData(data);
    res.json({ success: true, job: data.savedJobs[idx] });
});

app.put('/api/saved-jobs/:id/reorder', (req, res) => {
    const data = readData();
    const idx = data.savedJobs.findIndex(sj => sj.id === req.params.id);
    if (idx === -1) {
        return res.status(404).json({ error: "Lavoro salvato non trovato" });
    }
    if (req.body.order !== undefined) {
        data.savedJobs[idx].order = req.body.order;
    }
    writeData(data);
    res.json({ success: true });
});

// Batch reorder endpoint for drag & drop
app.put('/api/saved-jobs/reorder/batch', (req, res) => {
    const data = readData();
    const orderedIds = req.body.orderedIds; // array of ids in new order
    if (!Array.isArray(orderedIds)) {
        return res.status(400).json({ error: "orderedIds deve essere un array" });
    }
    orderedIds.forEach((id, index) => {
        const job = data.savedJobs.find(sj => sj.id === id);
        if (job) {
            job.order = index;
        }
    });
    writeData(data);
    res.json({ success: true });
});

app.delete('/api/saved-jobs/:id', (req, res) => {
    const data = readData();
    data.savedJobs = data.savedJobs.filter(sj => sj.id !== req.params.id);
    delete data.savedJobsCompleted[req.params.id];
    writeData(data);
    res.json({ success: true });
});

app.post('/api/saved-jobs/:id/complete', (req, res) => {
    const data = readData();
    const id = req.params.id;
    const job = data.savedJobs.find(sj => sj.id === id);
    if (!job) {
        return res.status(404).json({ error: "Lavoro salvato non trovato" });
    }
    if (!data.savedJobsCompleted[id]) {
        data.savedJobsCompleted[id] = 0;
    }
    data.savedJobsCompleted[id] += 1;
    writeData(data);
    res.json({ success: true, count: data.savedJobsCompleted[id] });
});

// ═══════════════════════════════════════════════════════════════════════════════
// ─── GAMIFICATION ─────────────────────────────────────────────────────────────
// ═══════════════════════════════════════════════════════════════════════════════

app.get('/api/gamification', (req, res) => {
    const data = readData();
    const levelInfo = calculateLevelInfo(data.gamification.totalXP);
    res.json({
        playerName: data.gamification.playerName,
        totalXP: data.gamification.totalXP,
        level: levelInfo.level,
        currentLevelXP: levelInfo.currentLevelXP,
        nextLevelXP: levelInfo.nextLevelXP,
        dailyPoints: data.gamification.dailyPoints,
        dailyPointsMax: data.gamification.dailyPointsMax
    });
});

app.put('/api/gamification', (req, res) => {
    const data = readData();
    if (req.body.playerName !== undefined) data.gamification.playerName = req.body.playerName;
    if (req.body.dailyPointsMax !== undefined) data.gamification.dailyPointsMax = Math.max(1, parseInt(req.body.dailyPointsMax) || 200);
    writeData(data);
    const levelInfo = calculateLevelInfo(data.gamification.totalXP);
    res.json({
        success: true,
        playerName: data.gamification.playerName,
        dailyPointsMax: data.gamification.dailyPointsMax,
        level: levelInfo.level,
        currentLevelXP: levelInfo.currentLevelXP,
        nextLevelXP: levelInfo.nextLevelXP
    });
});

// ═══════════════════════════════════════════════════════════════════════════════
// ─── CRON JOBS (CRUD) ────────────────────────────────────────────────────────
// ═══════════════════════════════════════════════════════════════════════════════

app.get('/api/cron', (req, res) => {
    const data = readData();
    res.json({ cronJobs: data.cronJobs, availableActions: getAvailableActions() });
});

app.post('/api/cron', (req, res) => {
    const { label, expression, action, enabled } = req.body;

    if (!cron.validate(expression)) {
        return res.status(400).json({ error: "Espressione cron non valida" });
    }
    if (!ACTION_REGISTRY[action]) {
        return res.status(400).json({ error: `Azione "${action}" non disponibile` });
    }

    const data = readData();
    const newCron = {
        id: Date.now().toString(),
        label: label || 'Nuovo Cron Job',
        expression,
        action,
        enabled: enabled !== false
    };
    data.cronJobs.push(newCron);
    writeData(data);

    startCronJob(newCron);
    res.json(newCron);
});

app.put('/api/cron/:id', (req, res) => {
    const data = readData();
    const idx = data.cronJobs.findIndex(cj => cj.id === req.params.id);
    if (idx === -1) {
        return res.status(404).json({ error: "Cron job non trovato" });
    }

    const cronJob = data.cronJobs[idx];
    if (req.body.label !== undefined) cronJob.label = req.body.label;
    if (req.body.expression !== undefined) {
        if (!cron.validate(req.body.expression)) {
            return res.status(400).json({ error: "Espressione cron non valida" });
        }
        cronJob.expression = req.body.expression;
    }
    if (req.body.action !== undefined) {
        if (!ACTION_REGISTRY[req.body.action]) {
            return res.status(400).json({ error: `Azione "${req.body.action}" non disponibile` });
        }
        cronJob.action = req.body.action;
    }
    if (req.body.enabled !== undefined) cronJob.enabled = req.body.enabled;

    writeData(data);

    // Restart the cron with new settings
    stopCronJob(cronJob.id);
    startCronJob(cronJob);

    res.json({ success: true, cronJob });
});

app.delete('/api/cron/:id', (req, res) => {
    const data = readData();
    stopCronJob(req.params.id);
    data.cronJobs = data.cronJobs.filter(cj => cj.id !== req.params.id);
    writeData(data);
    res.json({ success: true });
});

// ─── Todo List ────────────────────────────────────────────────────────────────
app.get('/api/todos', (req, res) => {
    res.json(readData().todoList);
});

app.post('/api/todos', (req, res) => {
    const data = readData();
    const newTodo = {
        id: Date.now().toString(),
        description: req.body.description,
        points: Math.min(Math.max(parseInt(req.body.points) || 5, 1), 50)
    };
    data.todoList.push(newTodo);
    writeData(data);
    res.json(newTodo);
});

app.put('/api/todos/:id', (req, res) => {
    const data = readData();
    const index = data.todoList.findIndex(i => i.id === req.params.id);
    if (index !== -1) {
        if (req.body.description !== undefined) data.todoList[index].description = req.body.description;
        if (req.body.points !== undefined) data.todoList[index].points = req.body.points;
        writeData(data);
        res.json({ success: true, todo: data.todoList[index] });
    } else res.status(404).json({ error: "Voce non trovata" });
});

app.delete('/api/todos/:id', (req, res) => {
    const data = readData();
    data.todoList = data.todoList.filter(i => i.id !== req.params.id);
    writeData(data);
    res.json({ success: true });
});

app.post('/api/todos/:id/complete', (req, res) => {
    const data = readData();
    const index = data.todoList.findIndex(i => i.id === req.params.id);
    if (index !== -1) {
        const itemObj = data.todoList[index];
        // Rimuove dal DB della TodoList e ritorna l'oggetto per l'operazione successiva lato Client
        data.todoList.splice(index, 1);
        writeData(data);
        res.json({ success: true, todo: itemObj });
    } else {
        res.status(404).json({ error: "Voce non trovata" });
    }
});

// ═══════════════════════════════════════════════════════════════════════════════
// ─── START SERVER ─────────────────────────────────────────────────────────────
// ═══════════════════════════════════════════════════════════════════════════════

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    // Load all dynamic cron jobs on startup
    loadAllCronJobs();
});
