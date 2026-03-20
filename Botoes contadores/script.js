let cont = 0;

const botao_mais = document.getElementById('mais');
const numero = document.getElementById('valor');

botao_mais.addEventListener('click', () =>{
    cont++;
    numero.textContent = cont;
}
);

const botao_menos = document.getElementById('menos');
botao_menos.addEventListener('click', () => {
    cont--;
    numero.textContent = cont;
})