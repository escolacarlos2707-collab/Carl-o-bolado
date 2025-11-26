const url = "https://jsonplaceholder.typicode.com/todos/1";
     const output = document.getElementById("output");
     const status = document.getElementById("status");
     function setLoading(on) {
       status.innerHTML = on
        ? 'Carregando <span class="spinner" aria-hidden="true"><span>'
        : "";
     }

     document
       .getElementById("btn-fetch")
       .addEventListener("click", async () => {
         output.textContent = "";
         setLoading(true);
       try{
        const res = await fetch(url, { method: "GET"});
        if (!res.ok) throw new Error("Status HTTP: " + res.status);
        const data = await res.json();
        output.textContent = JSON.stringify(data, null, 2);
       } catch (err) {
        output.textContent = "Erro: " + err.message;
        output.classList.add("error");
       } finally {
        setLoading(false);
       }
      })
/* script.js
   Interatividade leve:
   - toggles do menu (mobile)
   - preenchimento do ano no footer
   - validação do formulário "contato"
   - mostrar/ocultar campo de mensagem quando necessário
*/

// aguarda DOM carregado
document.addEventListener('DOMContentLoaded', function () {

  /* --------- menu mobile toggle (vários botões em cada página) --------- */
  ['navToggle','navToggle2','navToggle3','navToggle4','navToggle5'].forEach(function(id){
    const btn = document.getElementById(id);
    if(!btn) return;
    const list = btn.nextElementSibling || document.getElementById(btn.getAttribute('aria-controls'));
    btn.addEventListener('click', function () {
      const expanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', String(!expanded));
      // simples toggle display (progressive enhancement)
      if (list.style.display === 'block') list.style.display = '';
      else list.style.display = 'block';
    });
  });

  /* --------- preencher anos nos footers --------- */
  const year = new Date().getFullYear();
  ['year','year2','year3','year4','year5'].forEach(function(id){
    const el = document.getElementById(id);
    if(el) el.textContent = year;
  });

  /* --------- lógica do formulário (contato.html) --------- */
  const form = document.getElementById('commentForm');
  const nameField = document.getElementById('name');
  const emailField = document.getElementById('email');
  const typeSelect = document.getElementById('type');
  const messageRow = document.getElementById('messageRow');
  const messageField = document.getElementById('message');

  // mostra/oculta textarea se o usuário escolher "Mensagem"
  if (typeSelect && messageRow) {
    typeSelect.addEventListener('change', function () {
      if (this.value === 'mensagem') messageRow.style.display = 'block';
      else messageRow.style.display = 'none';
    });
  }

  // validação simples e amigável
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      // reset de erros
      setError('err-name','');
      setError('err-email','');
      setError('err-message','');
      setFormResult('');

      let valid = true;

      // nome
      if (!nameField.value || nameField.value.trim().length < 2) {
        setError('err-name','Por favor, informe um nome com ao menos 2 caracteres.');
        valid = false;
      }

      // email (regex simples)
      const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailField.value || !emailRe.test(emailField.value)) {
        setError('err-email','Por favor, informe um email válido.');
        valid = false;
      }

      // mensagem (somente se tipo == mensagem)
      if (typeSelect && typeSelect.value === 'mensagem') {
        if (!messageField.value || messageField.value.trim().length < 10) {
          setError('err-message','Mensagem precisa ter ao menos 10 caracteres.');
          valid = false;
        }
      }

      if (!valid) {
        setFormResult('Existem erros no formulário. Verifique os campos acima.', 'error');
        return;
      }

      // sucesso (nesta versão demo não há backend — mostramos confirmação)
      setFormResult('Obrigado! Seu comentário foi recebido localmente.', 'success');
      form.reset();
      if (messageRow) messageRow.style.display = 'none';
    });
  }

  /* utilitários para feedback UX */
  function setError(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  }
  function setFormResult(text, type){
    const el = document.getElementById('formResult');
    if(!el) return;
    el.textContent = text;
    if(type === 'error') el.style.color = '#ffb4b4';
    else if(type === 'success') el.style.color = '#b6f7d0';
    else el.style.color = '';
  }
});

