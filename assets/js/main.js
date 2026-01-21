// User Authentication
class Auth {
  constructor() {
    this.currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
    this.users = JSON.parse(localStorage.getItem('users')) || [];
  }

  register(email, password, fullName) {
    if (this.users.find(u => u.email === email)) {
      return { success: false, message: 'Email already registered' };
    }

    const newUser = {
      id: Date.now(),
      email,
      password, // In real app, this should be hashed
      fullName,
      role: 'user',
      createdAt: new Date()
    };

    this.users.push(newUser);
    localStorage.setItem('users', JSON.stringify(this.users));
    return { success: true, message: 'Registration successful' };
  }

  login(email, password, role = 'user') {
    const user = this.users.find(u => u.email === email && u.password === password && u.role === role);
    if (user) {
      this.currentUser = user;
      localStorage.setItem('currentUser', JSON.stringify(user));
      return { success: true, message: 'Login successful' };
    }
    return { success: false, message: 'Invalid credentials' };
  }

  logout() {
    this.currentUser = null;
    localStorage.removeItem('currentUser');
  }

  isLoggedIn() {
    return this.currentUser !== null;
  }

  getCurrentUser() {
    return this.currentUser;
  }
}

// Food Database
class FoodDatabase {
  constructor() {
    this.foods = JSON.parse(localStorage.getItem('foods')) || this.getDefaultFoods();
    this.meals = JSON.parse(localStorage.getItem('meals')) || [];
  }

  getDefaultFoods() {
    return [
      { id: 1, name: 'Apple', calories: 52, carbs: 14, protein: 0.3, fat: 0.2, glycemicIndex: 36 },
      { id: 2, name: 'Banana', calories: 89, carbs: 23, protein: 1.1, fat: 0.3, glycemicIndex: 51 },
      { id: 3, name: 'Chicken Breast', calories: 165, carbs: 0, protein: 31, fat: 3.6, glycemicIndex: 0 },
      { id: 4, name: 'Brown Rice', calories: 111, carbs: 23, protein: 2.6, fat: 0.9, glycemicIndex: 68 },
      { id: 5, name: 'Spinach', calories: 23, carbs: 3.6, protein: 2.9, fat: 0.4, glycemicIndex: 0 },
      { id: 6, name: 'Sweet Potato', calories: 86, carbs: 20, protein: 1.6, fat: 0.1, glycemicIndex: 63 },
      { id: 7, name: 'Salmon', calories: 208, carbs: 0, protein: 20, fat: 13, glycemicIndex: 0 },
      { id: 8, name: 'Broccoli', calories: 34, carbs: 7, protein: 2.8, fat: 0.4, glycemicIndex: 0 }
    ];
  }

  getAllFoods() {
    return this.foods;
  }

  searchFoods(query) {
    return this.foods.filter(f => f.name.toLowerCase().includes(query.toLowerCase()));
  }

  addFood(food) {
    food.id = Date.now();
    this.foods.push(food);
    localStorage.setItem('foods', JSON.stringify(this.foods));
    return food;
  }

  updateFood(id, updatedFood) {
    const index = this.foods.findIndex(f => f.id == id);
    if (index > -1) {
      this.foods[index] = { ...this.foods[index], ...updatedFood };
      localStorage.setItem('foods', JSON.stringify(this.foods));
      return this.foods[index];
    }
    return null;
  }

  deleteFood(id) {
    this.foods = this.foods.filter(f => f.id != id);
    localStorage.setItem('foods', JSON.stringify(this.foods));
  }

  addMeal(userId, mealData) {
    const meal = {
      id: Date.now(),
      userId,
      date: new Date().toISOString().split('T')[0],
      ...mealData
    };
    this.meals.push(meal);
    localStorage.setItem('meals', JSON.stringify(this.meals));
    return meal;
  }

  getUserMeals(userId, date = null) {
    let userMeals = this.meals.filter(m => m.userId === userId);
    if (date) {
      userMeals = userMeals.filter(m => m.date === date);
    }
    return userMeals;
  }

  getMealsByDate(userId, date) {
    return this.meals.filter(m => m.userId === userId && m.date === date);
  }
}

// Meal Plans
class MealPlans {
  constructor() {
    this.plans = JSON.parse(localStorage.getItem('mealPlans')) || this.getDefaultPlans();
    this.userPlans = JSON.parse(localStorage.getItem('userMealPlans')) || [];
  }

  getDefaultPlans() {
    return [
      {
        id: 1,
        name: 'Balanced Diet Plan',
        description: 'A balanced mix of proteins, carbs, and fats',
        meals: ['Chicken Breast', 'Brown Rice', 'Broccoli'],
        targetCalories: 2000,
        targetCarbs: 225
      },
      {
        id: 2,
        name: 'Low Glycemic Plan',
        description: 'Focus on low glycemic index foods',
        meals: ['Salmon', 'Spinach', 'Sweet Potato'],
        targetCalories: 1800,
        targetCarbs: 180
      }
    ];
  }

  getAllPlans() {
    return this.plans;
  }

  addPlan(plan) {
    plan.id = Date.now();
    this.plans.push(plan);
    localStorage.setItem('mealPlans', JSON.stringify(this.plans));
    return plan;
  }

  updatePlan(id, updatedPlan) {
    const index = this.plans.findIndex(p => p.id == id);
    if (index > -1) {
      this.plans[index] = { ...this.plans[index], ...updatedPlan };
      localStorage.setItem('mealPlans', JSON.stringify(this.plans));
      return this.plans[index];
    }
    return null;
  }

  deletePlan(id) {
    this.plans = this.plans.filter(p => p.id != id);
    localStorage.setItem('mealPlans', JSON.stringify(this.plans));
  }

  assignPlanToUser(userId, planId) {
    const assignment = {
      id: Date.now(),
      userId,
      planId,
      assignedDate: new Date()
    };
    this.userPlans.push(assignment);
    localStorage.setItem('userMealPlans', JSON.stringify(this.userPlans));
    return assignment;
  }
}

// Navigation
function setupNavigation() {
  const auth = new Auth();
  const navRight = document.querySelector('.nav-right');

  if (navRight) {
    if (auth.isLoggedIn()) {
      const user = auth.getCurrentUser();
      navRight.innerHTML = `
        <span>Welcome, ${user.fullName}</span>
        <a href="../../index.html" onclick="logout()" class="btn btn-secondary" style="padding: 0.5rem 1rem;">Logout</a>
      `;
    } else {
      navRight.innerHTML = `
        <a href="../../login.html" class="btn btn-secondary" style="padding: 0.5rem 1rem;">Login</a>
        <a href="../../signup.html" class="btn btn-primary" style="padding: 0.5rem 1rem;">Sign Up</a>
      `;
    }
  }
}

function logout() {
  const auth = new Auth();
  auth.logout();
  window.location.href = '../../index.html';
}

// Modal Management
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('show');
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('show');
  }
}

// Alert Messages
function showAlert(message, type = 'info') {
  const alertDiv = document.createElement('div');
  alertDiv.className = `alert alert-${type}`;
  alertDiv.textContent = message;
  
  const main = document.querySelector('main');
  if (main) {
    main.insertBefore(alertDiv, main.firstChild);
  }

  setTimeout(() => alertDiv.remove(), 3000);
}

// Check Login Status
function checkLoginStatus() {
  const auth = new Auth();
  if (!auth.isLoggedIn()) {
    window.location.href = '../../login.html';
  }
}

// Format Date
function formatDate(dateString) {
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(dateString).toLocaleDateString('en-US', options);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', setupNavigation);
