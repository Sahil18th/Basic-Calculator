const input = document.getElementById("inputBox");

const buttons = document.querySelectorAll('button');

let str = '';

for( let i = 0; i < buttons.length; i++)
{
    let buttonsElement = buttons?.[i];

    buttonsElement.addEventListener('click', (e) =>
    {
        let innerHtml = e.target.innerHTML;
        if(innerHtml === 'AC')
        {
            str = '';
            input.value = str;
        }
        else if(innerHtml === 'DEL')
        {
            str = str.substring(0, str.length - 1);
            input.value = str;
        }
        else if(innerHtml === '=')
        {
            str = eval(str);
            input.value = str;
        }
        else
        {
            str += e.target.innerHTML;
            input.value = str;
        }
    });
}