console.log("ola,mundo");
document.write("<p>manipulando o Dom!</p>");

document.getElementById('botao').onclick = function(){
    alert('Ola, mundo! O script externo funcionou!');
    console.log('testando funcao');
}
