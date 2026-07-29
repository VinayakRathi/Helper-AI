// ============================================
// WorkNear AI Simulation Engine
// ============================================

const AIEngine = {
  // ---- Price Estimation ----
  estimatePrice(taskData) {
    const basePrices = {
      grocery: 250, medicine: 200, cleaning: 450, cooking: 400,
      hospital: 500, bills: 150, queue: 200, pet: 300,
      luggage: 350, document: 180, elderly: 500, other: 250
    };

    let base = basePrices[taskData.category] || 250;
    const urgencyMultiplier = { low: 0.9, normal: 1, urgent: 1.3, emergency: 1.8 };
    const distanceFactor = 1 + (taskData.distance || 2) * 0.05;
    const timeFactor = this.getTimeFactor();

    const price = Math.round(base * (urgencyMultiplier[taskData.urgency] || 1) * distanceFactor * timeFactor);
    return { min: Math.round(price * 0.85), max: Math.round(price * 1.15), suggested: price };
  },

  getTimeFactor() {
    const hour = new Date().getHours();
    if (hour >= 6 && hour < 9) return 1.1;
    if (hour >= 9 && hour < 17) return 1.0;
    if (hour >= 17 && hour < 21) return 1.15;
    return 1.25; // Night
  },

  // ---- Task Classification ----
  classifyTask(title, description) {
    const text = `${title} ${description}`.toLowerCase();
    const categories = {
      grocery: ['grocery', 'vegetables', 'fruits', 'shopping', 'supermarket', 'store', 'buy food', 'provisions'],
      medicine: ['medicine', 'pharmacy', 'prescription', 'medical', 'tablets', 'pills', 'drug store', 'health'],
      cleaning: ['clean', 'cleaning', 'sweep', 'mop', 'dust', 'wash', 'housekeep', 'tidy'],
      cooking: ['cook', 'cooking', 'food', 'meal', 'lunch', 'dinner', 'breakfast', 'kitchen'],
      hospital: ['hospital', 'doctor', 'clinic', 'checkup', 'appointment', 'medical visit', 'health check'],
      bills: ['bill', 'payment', 'electricity', 'water', 'gas', 'recharge', 'pay'],
      queue: ['queue', 'line', 'standing', 'wait', 'waiting', 'stand in'],
      pet: ['pet', 'dog', 'cat', 'walk', 'animal', 'feeding'],
      luggage: ['luggage', 'move', 'shift', 'heavy', 'carry', 'transport', 'lift'],
      document: ['document', 'delivery', 'courier', 'paper', 'parcel', 'letter', 'post'],
      elderly: ['elderly', 'senior', 'old age', 'companion', 'caretaker', 'assist']
    };

    let bestMatch = 'other';
    let bestScore = 0;

    for (const [category, keywords] of Object.entries(categories)) {
      const score = keywords.filter(kw => text.includes(kw)).length;
      if (score > bestScore) { bestScore = score; bestMatch = category; }
    }

    const confidence = Math.min(95, 60 + bestScore * 12);
    return { category: bestMatch, confidence, keywords: categories[bestMatch]?.filter(kw => text.includes(kw)) || [] };
  },

  // ---- Difficulty Assessment ----
  assessDifficulty(taskData) {
    let score = 1;
    if (taskData.urgency === 'urgent') score += 1;
    if (taskData.urgency === 'emergency') score += 2;
    if (taskData.distance > 5) score += 1;
    if (['hospital', 'luggage', 'elderly'].includes(taskData.category)) score += 1;
    if (taskData.description && taskData.description.length > 100) score += 0.5;

    const levels = ['Easy', 'Easy', 'Medium', 'Medium', 'Hard', 'Hard'];
    const colors = ['#22C55E', '#22C55E', '#F59E0B', '#F59E0B', '#EF4444', '#EF4444'];
    const idx = Math.min(Math.floor(score), 5);

    return { level: levels[idx], score: Math.min(5, score), color: colors[idx] };
  },

  // ---- Time Estimation ----
  estimateTime(taskData) {
    const baseTimes = {
      grocery: 45, medicine: 30, cleaning: 120, cooking: 90,
      hospital: 180, bills: 30, queue: 60, pet: 45,
      luggage: 60, document: 30, elderly: 120, other: 60
    };

    let time = baseTimes[taskData.category] || 60;
    const travelTime = Math.round((taskData.distance || 2) * 5);
    const total = time + travelTime;

    const hours = Math.floor(total / 60);
    const mins = total % 60;
    const display = hours > 0 ? `${hours}h ${mins}m` : `${mins} min`;

    return { minutes: total, display, travelTime, taskTime: time };
  },

  // ---- Worker Recommendation ----
  recommendWorkers(taskData, workers) {
    return workers
      .filter(w => w.available)
      .map(w => {
        let score = 0;
        score += w.rating * 15;
        score += Math.min(w.completedTasks, 500) * 0.05;
        score += (10 - parseFloat(w.distance)) * 3;
        
        const distKm = parseFloat(w.distance);
        const etaMin = Math.round(distKm * 4 + Math.random() * 5);

        const hasSkill = w.skills.some(s => 
          s.toLowerCase().includes(taskData.category) || 
          taskData.category.includes(s.toLowerCase())
        );
        if (hasSkill) score += 20;

        return { ...w, matchScore: Math.round(score), eta: `${etaMin} min` };
      })
      .sort((a, b) => b.matchScore - a.matchScore);
  },

  // ---- ETA Prediction ----
  predictETA(distance) {
    const baseSpeed = 15; // km/h average in city
    const trafficFactor = 1 + Math.random() * 0.3;
    const timeMin = Math.round((distance / baseSpeed) * 60 * trafficFactor);
    return { minutes: timeMin, display: `${timeMin} min`, distance: `${distance} km` };
  },

  // ---- Fraud Detection ----
  detectFraud(taskData) {
    let riskScore = 0;
    const flags = [];

    if (taskData.price > 2000) { riskScore += 15; flags.push('High price task'); }
    if (taskData.urgency === 'emergency') { riskScore += 10; flags.push('Emergency urgency'); }
    if (taskData.distance > 10) { riskScore += 10; flags.push('Long distance'); }
    if (!taskData.description || taskData.description.length < 10) { riskScore += 20; flags.push('Vague description'); }

    const level = riskScore > 30 ? 'High' : riskScore > 15 ? 'Medium' : 'Low';
    const color = riskScore > 30 ? '#EF4444' : riskScore > 15 ? '#F59E0B' : '#22C55E';

    return { score: riskScore, level, color, flags, safe: riskScore <= 30 };
  },

  // ---- Full Analysis ----
  analyzeTask(title, description, urgency = 'normal', distance = 2) {
    const classification = this.classifyTask(title, description);
    const taskData = { category: classification.category, urgency, distance, description, title };
    
    const pricing = this.estimatePrice(taskData);
    const difficulty = this.assessDifficulty(taskData);
    const timeEst = this.estimateTime(taskData);
    const fraud = this.detectFraud({ ...taskData, price: pricing.suggested });
    const workers = this.recommendWorkers(taskData, MockWorkers);

    return {
      classification,
      pricing,
      difficulty,
      timeEstimate: timeEst,
      fraud,
      recommendedWorkers: workers,
      distance: `${distance} km`
    };
  }
};

if (typeof window !== 'undefined') {
  window.AIEngine = AIEngine;
}
