let my_array_of_todos = [
  {
    title_of_todo: "this is my first todo",
    completed: true,
  },
  {
    title_of_todo: "this is my second todo",
    completed: true,
  },
  {
    title_of_todo: "this is my rjnfl todo",
    completed: true,
  },
];


// i got the main section div here by the id
let main_Section = document.getElementById("main-section");


// create the element you want to add to the main seciton div
let one_todo = document.createElement("div");
one_todo.className = "test_class";

my_array_of_todos.forEach(element => {
    console.log(element.title_of_todo)
});

let check_box_input = document.createElement("input");
check_box_input.type = "checkbox";
check_box_input.name = "check";
check_box_input.id = "box";

one_todo.appendChild(check_box_input);

let p_tag_for_main_text = document.createElement("p");
p_tag_for_main_text.textContent = "this is the first todo"

one_todo.appendChild(p_tag_for_main_text)

let first_div = document.createElement("div");

let complete = document.createElement("button");
complete.textContent = "complete";

let delete_button = document.createElement("button");
delete_button.textContent = "delete";

first_div.appendChild(complete);
first_div.appendChild(delete_button);

one_todo.appendChild(first_div);

main_Section.appendChild(one_todo);