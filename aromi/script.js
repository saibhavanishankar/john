let step = 0;
let profile = { energy: "", pain: "", goal: "" };
let fitnessChart;

function logTerm(msg) {
    const term = document.getElementById('terminal');
    const div = document.createElement('div');
    div.innerHTML = `> ${msg}`;
    term.prepend(div);
}

function appendMsg(text, type) {
    const chat = document.getElementById('chatWindow');
    const msg = document.createElement('div');
    msg.className = `msg ${type}-msg`;
    msg.innerText = text;
    chat.appendChild(msg);
    chat.scrollTop = chat.scrollHeight;
}

async function handleChat() {
    const input = document.getElementById('chatInput');
    const val = input.value.trim();
    if (!val) return;

    appendMsg(val, 'user');
    input.value = "";
    
    if (step === 0) {
        profile.energy = val.toLowerCase();
        logTerm("COACHING: Evaluating neural recovery...");
        setTimeout(() => {
            appendMsg("Got it. Are we dealing with any physical pain or injuries today?", "ai");
            step++;
        }, 800);
    } else if (step === 1) {
        profile.pain = val.toLowerCase();
        logTerm("COACHING: Risk assessment in progress...");
        setTimeout(() => {
            appendMsg("Understood. Finally, what's our main focus today: Strength or Fat Loss?", "ai");
            step++;
        }, 800);
    } else {
        profile.goal = val.toLowerCase();
        logTerm("COACHING: Finalizing personalized strategy...");
        setTimeout(() => {
            appendMsg("I've personalized your entire dashboard. Check the insights above!", "ai");
            generatePersonalizedCoaching();
        }, 1000);
    }
}

function generatePersonalizedCoaching() {
    let insight, workout, nutrition, rec, sta;

    // Personalized Coaching Logic
    if (profile.pain.includes("pain") || profile.pain.includes("hurt")) {
        insight = "Coach's Note: I've detected a high injury risk. We are prioritizing longevity today. Do not push through sharp pain.";
        workout = "<strong>Adaptive Recovery:</strong> 20 min Yoga + Joint Flossing. Skip all loaded lifts.";
        nutrition = "<strong>Healing Logic:</strong> 3g Omega-3s + Magnesium. Stay at maintenance calories.";
        rec = 30; sta = 40;
    } else if (profile.energy.includes("bad") || profile.energy.includes("poor")) {
        insight = "Coach's Note: Your energy is low. I'm lowering your volume to prevent central nervous system burnout.";
        workout = "<strong>Deload Session:</strong> 3x12 Light weights. Focus on mind-muscle connection.";
        nutrition = "<strong>Energy Pivot:</strong> Increase complex carbs by 50g. Hydrate aggressively.";
        rec = 50; sta = 35;
    } else {
        insight = "Coach's Note: All systems are green. This is a peak performance day. Focus on hitting a personal best!";
        workout = profile.goal.includes("strength") ? "<strong>Power Session:</strong> 5x5 Compound Squats at 85%." : "<strong>HIIT Shred:</strong> 40s Burpees / 20s Rest. 10 Rounds.";
        nutrition = "<strong>Anabolic Focus:</strong> High protein surplus. Post-workout fast-digesting carbs.";
        rec = 95; sta = 90;
    }

    document.getElementById('coachingInsight').innerText = insight;
    document.getElementById('workoutOut').innerHTML = workout;
    document.getElementById('nutritionOut').innerHTML = nutrition;
    document.getElementById('recVal').innerText = rec + "%";
    document.getElementById('staVal').innerText = sta + "%";
    initChart(rec, sta);
}

function initChart(r, s) {
    const ctx = document.getElementById('fitnessChart').getContext('2d');
    if (fitnessChart) fitnessChart.destroy();
    fitnessChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5'],
            datasets: [{ data: [60, 65, s-10, s, r], borderColor: '#00f2fe', tension: 0.4 }]
        },
        options: { responsive: true, maintainAspectRatio: false, scales: { y: { display: false } } }
    });
}