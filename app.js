const input = document.querySelector('.input-list');
const button = document.querySelector('.btn');
const list = document.querySelector('.list-group');
const divs = document.querySelectorAll('.search')
const but = document.querySelector('.but');
const search = document.querySelector('#search-input');

button.addEventListener('click',addTodo);
list.addEventListener('click',deleteList);

function addTodo(e){
    e.preventDefault();

    const listDiv = document.createElement('div');
    listDiv.classList.add('lists');

    const addList = document.createElement('li');
    addList.innerText= input.value;
    addList.classList.add('add-list');
    listDiv.appendChild(addList);

    const buttonAdd = document.createElement('button');
    buttonAdd.innerHTML='<i class= \'fa-solid fa-circle-check fa-2x\'></i>';
    buttonAdd.classList.add('add-btn');
    listDiv.appendChild(buttonAdd);

    const buttonRemove = document.createElement('button');
    buttonRemove.innerHTML='<i class= \'fa-solid fa-trash fa-2x\'></i>';
    buttonRemove.classList.add('add-btn');
    listDiv.appendChild(buttonRemove);

    list.appendChild(listDiv);
}

function deleteList(e){
    if(e.target.classList.contains('fa-trash')){
        e.target.closest('.lists').remove();
    }
    if(e.target.classList.contains('fa-circle-check')){
        e.target.closest('.lists').classList.toggle('check');
    }
}

but.addEventListener('click',function(e){
    e.preventDefault();
    divs[0].classList.toggle('expand');
})

const filter = (word)=>{
    Array.from(list.children)
    .forEach(lists=>{
        if(lists.textContent.toLowerCase().includes(word)){
            lists.classList.remove('remove');
        }else{
            lists.classList.add('remove');
        }
    })
}

search.addEventListener('keyup',()=>{
    const word = search.value.trim().toLowerCase();
    filter(word);
})