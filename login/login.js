document.addEventListener('DOMContentLoaded', function() {
  // Elementos da interface
  const loginTab = document.getElementById('login-tab');
  const signupTab = document.getElementById('signup-tab');
  const loginForm = document.getElementById('login-form');
  const signupForm = document.getElementById('signup-form');
  const toastContainer = document.getElementById('toast-container');
  const passwordInput = document.getElementById('signup-password');
  const confirmInput = document.getElementById('signup-confirm');
  const strengthBar = document.getElementById('strength-bar');
  const strengthText = document.getElementById('strength-text');
  const checkIcon = document.getElementById('confirm-check');
  
  // Elemento de telefone (NOVO)
  const phoneInput = document.getElementById('telefone');
  
  // Alternar entre abas
  loginTab.addEventListener('click', function() {
    loginTab.classList.add('active');
    signupTab.classList.remove('active');
    loginForm.classList.add('active');
    signupForm.classList.remove('active');
  });
  
  signupTab.addEventListener('click', function() {
    signupTab.classList.add('active');
    loginTab.classList.remove('active');
    signupForm.classList.add('active');
    loginForm.classList.remove('active');
  });
  
  // Alternar visibilidade de senha
  document.querySelectorAll('.toggle-password').forEach(button => {
    button.addEventListener('click', function() {
      const input = this.parentElement.querySelector('input');
      const icon = this.querySelector('i');
      
      if (input.type === 'password') {
        input.type = 'text';
        icon.classList.replace('fa-eye', 'fa-eye-slash');
      } else {
        input.type = 'password';
        icon.classList.replace('fa-eye-slash', 'fa-eye');
      }
    });
  });
  
  // Validar força da senha
  if (passwordInput) {
    passwordInput.addEventListener('input', function() {
      const password = this.value;
      updatePasswordStrength(password);
    });
  }
  
  // Verificar correspondência de senhas
  if (confirmInput) {
    confirmInput.addEventListener('input', function() {
      const password = passwordInput.value;
      const confirm = this.value;
      
      if (confirm.length > 0 && password === confirm) {
        checkIcon.classList.add('visible');
      } else {
        checkIcon.classList.remove('visible');
      }
    });
  }
  
  // Formatação automática do telefone (NOVO)
  if (phoneInput) {
    phoneInput.addEventListener('input', function() {
      const value = this.value.replace(/\D/g, '');
      let formatted = '';
      
      if (value.length > 0) {
        formatted = `(${value.substring(0, 2)}`;
        
        if (value.length > 2) {
          formatted += `) ${value.substring(2, 7)}`;
        }
        
        if (value.length > 7) {
          formatted += `-${value.substring(7, 11)}`;
        }
      }
      
      this.value = formatted;
    });
  }
  
  // Submissão do formulário de login
  loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    
    // Validação simples
    if (!validateEmail(email)) {
      showToast('Por favor, insira um email válido', 'error');
      return;
    }
    
    if (password.length < 6) {
      showToast('A senha deve ter pelo menos 6 caracteres', 'error');
      return;
    }
    
    // Simular login
    simulateSubmission(this, 'Login realizado com sucesso!');
  });
  
  // Submissão do formulário de cadastro
  signupForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;
    const phone = document.getElementById('telefone').value; // NOVO
    const password = document.getElementById('signup-password').value;
    const confirm = document.getElementById('signup-confirm').value;
    
    // Validação
    if (name.trim().length < 3) {
      showToast('Por favor, insira seu nome completo', 'error');
      return;
    }
    
    if (!validateEmail(email)) {
      showToast('Por favor, insira um email válido', 'error');
      return;
    }
    
    // Validação do telefone (NOVO)
    if (!validatePhone(phone)) {
      showToast('Telefone inválido! Formato: (DD) 9XXXX-XXXX', 'error');
      return;
    }
    
    if (password.length < 8) {
      showToast('A senha deve ter pelo menos 8 caracteres', 'error');
      return;
    }
    
    if (password !== confirm) {
      showToast('As senhas não coincidem', 'error');
      return;
    }
    
    // Simular cadastro
    simulateSubmission(this, 'Conta criada com sucesso!');
  });
  
  // Login com redes sociais
  document.querySelectorAll('.social-btn').forEach(button => {
    button.addEventListener('click', function() {
      const provider = this.classList.contains('google') ? 'Google' : 
                      this.classList.contains('facebook') ? 'Facebook' : 'Twitter';
      
      // Mostrar feedback visual
      const originalContent = this.innerHTML;
      this.innerHTML = `<i class="fas fa-spinner fa-spin"></i>`;
      this.disabled = true;
      
      // =====================================================================
      // INÍCIO DA ÁREA OAuth 2.0 - ONDE VOCÊ IMPLEMENTARÁ A AUTENTICAÇÃO REAL
      // =====================================================================
      
      // Para implementar OAuth 2.0, você precisará:
      // 1. Configurar aplicativos nos provedores (Google Cloud, Facebook Developers, etc.)
      // 2. Obter Client IDs e Client Secrets
      // 3. Implementar o fluxo de autenticação específico para cada provedor
      
      // Exemplo de fluxo para Google:
      /*
      if (provider === 'Google') {
        // Configurar parâmetros OAuth
        const clientId = 'SEU_CLIENT_ID_GOOGLE';
        const redirectUri = encodeURIComponent('SUA_REDIRECT_URI');
        const scope = encodeURIComponent('profile email');
        const authUrl = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${clientId}&redirect_uri=${redirectUri}&response_type=code&scope=${scope}`;
        
        // Redirecionar para a página de autenticação do Google
        window.location.href = authUrl;
        return;
      }
      */
      
      // Exemplo de fluxo para Facebook:
      /*
      if (provider === 'Facebook') {
        const clientId = 'SEU_APP_ID_FACEBOOK';
        const redirectUri = encodeURIComponent('SUA_REDIRECT_URI');
        const scope = encodeURIComponent('public_profile,email');
        const authUrl = `https://www.facebook.com/v12.0/dialog/oauth?client_id=${clientId}&redirect_uri=${redirectUri}&response_type=code&scope=${scope}`;
        
        window.location.href = authUrl;
        return;
      }
      */
      
      // =====================================================================
      // FIM DA ÁREA OAuth 2.0
      // =====================================================================
      
      // Simular processo de autenticação (REMOVER ESTA SIMULAÇÃO NA IMPLEMENTAÇÃO REAL)
      setTimeout(() => {
        showToast(`Login com ${provider} realizado com sucesso!`, 'success');
        this.innerHTML = originalContent;
        this.disabled = false;
        
        // Redirecionar após login
        setTimeout(() => {
          // window.location.href = 'dashboard.html';
        }, 1500);
      }, 2000);
    });
  });

  // =====================================================================
  // ÁREA PARA MANIPULAR O RETORNO DO OAUTH 2.0
  // =====================================================================
  /*
  // Você precisará criar uma página de callback (ex: oauth-callback.html)
  // que processa o código de autorização retornado pelo provedor
  
  function handleOAuthCallback() {
    // Obter o código de autorização da URL
    const urlParams = new URLSearchParams(window.location.search);
    const code = urlParams.get('code');
    const provider = urlParams.get('provider'); // Você precisará passar o provider como parâmetro
    
    if (code) {
      // Trocar o código por um token de acesso
      fetch('/api/oauth/token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          code, 
          provider,
          redirect_uri: 'SUA_REDIRECT_URI'
        })
      })
      .then(response => response.json())
      .then(data => {
        if (data.access_token) {
          // Armazenar o token de acesso
          localStorage.setItem('oauth_token', data.access_token);
          
          // Obter informações do usuário
          return fetch('/api/userinfo', {
            headers: { 'Authorization': `Bearer ${data.access_token}` }
          });
        } else {
          throw new Error('Falha ao obter token de acesso');
        }
      })
      .then(response => response.json())
      .then(userData => {
        // Autenticar o usuário em seu sistema
        // Redirecionar para a página principal
        window.location.href = 'dashboard.html';
      })
      .catch(error => {
        console.error('Erro na autenticação OAuth:', error);
        showToast('Falha na autenticação com ' + provider, 'error');
      });
    }
  }
  
  // Chamar a função de callback quando na página de retorno
  if (window.location.pathname.includes('oauth-callback.html')) {
    handleOAuthCallback();
  }
  */
  // =====================================================================
  
  // Funções auxiliares
  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }
  
  // Função de validação de telefone (NOVO)
  function validatePhone(phone) {
    const cleaned = phone.replace(/\D/g, '');
    return cleaned.length === 11;
  }
  
  function updatePasswordStrength(password) {
    let strength = 0;
    let text = '';
    let color = '';
    
    if (password.length > 0) {
      if (password.length < 6) {
        strength = 33;
        text = 'Senha fraca';
        color = 'var(--error)';
      } else if (password.length < 10) {
        strength = 66;
        text = 'Senha média';
        color = 'var(--warning)';
      } else {
        strength = 100;
        text = 'Senha forte';
        color = 'var(--success)';
      }
    }
    
    strengthBar.style.width = `${strength}%`;
    strengthBar.style.background = color;
    strengthText.textContent = text;
    strengthText.style.color = color;
  }
  
  function simulateSubmission(form, successMessage) {
    const button = form.querySelector('.btn');
    button.classList.add('loading');
    
    // Simular processamento
    setTimeout(() => {
      button.classList.remove('loading');
      showToast(successMessage, 'success');
      
      // Reset form after success
      setTimeout(() => {
        form.reset();
        if (strengthBar) {
          strengthBar.style.width = '0%';
          strengthText.textContent = '';
        }
        if (checkIcon) checkIcon.classList.remove('visible');
        // Reset do telefone (NOVO)
        if (phoneInput) phoneInput.value = '';
      }, 1500);
    }, 2000);
  }
  
  function showToast(message, type = 'error') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
      <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
      ${message}
    `;
    
    toastContainer.appendChild(toast);
    
    // Remover após 5 segundos
    setTimeout(() => {
      toast.remove();
    }, 5000);
  }
});