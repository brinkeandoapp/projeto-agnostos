document.addEventListener('DOMContentLoaded', function () {
  var menu = document.getElementById('menuNavegacao');
  var links = menu.querySelectorAll('a.nav-link, #btnSimuladorCripto');

  for (var i = 0; i < links.length; i++) {
    links[i].addEventListener('click', fecharMenu);
  }

  function fecharMenu() {
    if (menu.classList.contains('show')) {
      var menuAberto = bootstrap.Collapse.getInstance(menu);
      if (menuAberto) {
        menuAberto.hide();
      }
    }
  }

  var modal = new bootstrap.Modal(document.getElementById('modalProduto'));
  var botoes = document.querySelectorAll('.btn-detalhes');

  for (var j = 0; j < botoes.length; j++) {
    botoes[j].addEventListener('click', abrirDetalhe);
  }

  function abrirDetalhe() {
    var titulo = this.getAttribute('data-titulo');
    var categoria = this.getAttribute('data-categoria');
    var descricao = this.getAttribute('data-descricao');
    var recursos = this.getAttribute('data-recursos').split(';');
    var lista = document.getElementById('modalProdutoRecursos');

    document.getElementById('modalProdutoTitulo').textContent = titulo;
    document.getElementById('modalProdutoCategoria').textContent = categoria;
    document.getElementById('modalProdutoDescricao').textContent = descricao;

    lista.innerHTML = '';
    for (var k = 0; k < recursos.length; k++) {
      var item = document.createElement('li');
      item.textContent = recursos[k];
      lista.appendChild(item);
    }

    modal.show();
  }

  document.getElementById('btnModalCotacao').addEventListener('click', function () {
    modal.hide();
  });

  var painel = document.getElementById('painelSimulador');
  var campoCripto = document.getElementById('inputTextoCripto');
  var saidaCripto = document.getElementById('resultadoHash');

  document.getElementById('btnSimuladorCripto').addEventListener('click', function () {
    if (painel.classList.contains('d-none')) {
      painel.classList.remove('d-none');
      painel.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      painel.classList.add('d-none');
    }
  });

  document.getElementById('btnGerarHash').addEventListener('click', function () {
    var texto = campoCripto.value.trim();

    if (texto === '') {
      saidaCripto.textContent = 'Digite um texto para cifrar.';
      return;
    }

    saidaCripto.textContent = cifrar(texto);
  });

  var form = document.getElementById('formContato');
  var alerta = document.getElementById('alertaFormulario');
  var campoNome = document.getElementById('nome');
  var campoEmail = document.getElementById('email');
  var campoTelefone = document.getElementById('telefone');
  var campoAssunto = document.getElementById('assunto');
  var campoMensagem = document.getElementById('mensagem');

  form.addEventListener('submit', function (evento) {
    evento.preventDefault();

    var nomeOk = campoNome.value.trim().length >= 3;
    var emailOk = validarEmail(campoEmail.value.trim());
    var telefoneOk = validarTelefone(campoTelefone.value);
    var assuntoOk = campoAssunto.value !== '';
    var mensagemOk = campoMensagem.value.trim().length >= 15;

    marcarCampo(campoNome, nomeOk);
    marcarCampo(campoEmail, emailOk);
    marcarCampo(campoTelefone, telefoneOk);
    marcarCampo(campoAssunto, assuntoOk);
    marcarCampo(campoMensagem, mensagemOk);

    if (nomeOk && emailOk && telefoneOk && assuntoOk && mensagemOk) {
      alerta.className = 'alert alert-agnostos-ok mt-3';
      alerta.textContent = 'Mensagem enviada. Obrigado, ' + campoNome.value.trim() + '. A equipe de engenharia responde em breve para ' + campoEmail.value.trim() + '.';
      form.reset();
      limparCampo(campoNome);
      limparCampo(campoEmail);
      limparCampo(campoTelefone);
      limparCampo(campoAssunto);
      limparCampo(campoMensagem);
    } else {
      alerta.className = 'alert alert-agnostos-erro mt-3';
      alerta.textContent = 'Corrija os campos marcados antes de enviar.';
    }
  });
});

function cifrar(texto) {
  var saida = '';

  for (var i = 0; i < texto.length; i++) {
    saida = saida + String.fromCharCode(texto.charCodeAt(i) + 1);
  }

  return saida;
}

function validarEmail(email) {
  var arroba = email.indexOf('@');
  var ponto = email.lastIndexOf('.');
  return arroba > 0 && ponto > arroba + 1 && ponto < email.length - 1;
}

function validarTelefone(telefone) {
  var numeros = telefone.replace(/\D/g, '');
  return numeros.length >= 10 && numeros.length <= 11;
}

function marcarCampo(campo, ok) {
  if (ok) {
    campo.classList.remove('is-invalid');
    campo.classList.add('is-valid');
  } else {
    campo.classList.remove('is-valid');
    campo.classList.add('is-invalid');
  }
}

function limparCampo(campo) {
  campo.classList.remove('is-valid');
  campo.classList.remove('is-invalid');
}
