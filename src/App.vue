<template>
  <div id="app">
    <header class="header">
      <div class="logo">
        <span class="icon">🎯</span>
        <h1>Prompt Mentor</h1>
      </div>
      <nav class="nav">
        <router-link to="/" class="nav-link">诊断</router-link>
        <router-link to="/sandbox" class="nav-link">沙盒</router-link>
        <router-link to="/history" class="nav-link">历史</router-link>
      </nav>
    </header>
    <main class="main">
      <router-view />
    </main>
  </div>
</template>

<style scoped>
.header {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  padding: 16px 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
}

.logo {
  display: flex;
  align-items: center;
  gap: 12px;
  color: white;
}

.logo .icon {
  font-size: 32px;
}

.logo h1 {
  font-size: 24px;
  font-weight: 600;
}

.nav {
  display: flex;
  gap: 8px;
}

.nav-link {
  color: rgba(255, 255, 255, 0.8);
  text-decoration: none;
  padding: 10px 20px;
  border-radius: 8px;
  transition: all 0.3s;
  font-weight: 500;
}

.nav-link:hover,
.nav-link.router-link-active {
  background: rgba(255, 255, 255, 0.2);
  color: white;
}

.main {
  padding: 30px;
  max-width: 1000px;
  margin: 0 auto;
}
</style>
