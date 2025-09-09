let todoList=JSON.parse(localStorage.getItem('todoList'))||[{ }];

renderTodoList();
function renderTodoList(){
    let todoListHTML='';
    todoList.forEach((todoObject,index)=>{
        const {name,dueDate}=todoObject; 
        const html=`
        <div>${name}</div>
        <div> ${dueDate} </div>
        <button class="delete-todo-btn js-delete-btn">Delete</button>
        `;//the delete is just a sting need to add listner so we need html 
        todoListHTML+=html;
    });
    document.querySelector('.js-todo-list').innerHTML=todoListHTML;

    //with just the qureyselector we can select the first element with the same class but with qureyselectorall we can select all the classes that have same class name
    document.querySelectorAll('.js-delete-btn')
        .forEach((deleteButton,index)=> {
            deleteButton.addEventListener('click',()=>{
                todoList.splice(index,1);//index is used by the feature of closure(used an parameter of outer function by inner function)
                renderTodoList();
            })
        });

      localStorage.setItem('todoList',JSON.stringify(todoList));
}

document.querySelector('.js-add-btn').addEventListener('click',()=>{
    addTodo();
});

function addTodo(){
const inputElement=document.querySelector('.js-name-input');
const name=inputElement.value;

const dateInputElement=document.querySelector('.js-due-date-input');
const dueDate=dateInputElement.value;
// todoList.push({
//     name:name,
//     dueDate:dueDate
// });
todoList.push({name,dueDate}); //same as upper do
inputElement.value='';
renderTodoList();
}