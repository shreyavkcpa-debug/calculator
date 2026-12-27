const buttons = document.querySelector(".buttons");
const ans = document.querySelector(".ans");
const operator = document.querySelector("#operator");


function allClear() {
    ans.innerText ="0";
}

function del() {
    ans.innerText = ans.innerText.slice(0, -1) || "0";
}

function showError(){
    ans.innerText = "syntax error";
}

buttons.addEventListener("click", (e) => {
    const value = e.target.innerText;
    

    if (value === "AC") {
        allClear();
    } else if (value === "DEL") {
        del();
    }else if(value === "="){
        let exp = ans.innerText;
        let num = exp.match(/(?:^|(?<=[+\-*/]))-\d+(?:\.\d+)?|\d+(?:\.\d+)?|[+\-*/]/g);


        if (
    !num ||
    num.join("") !== exp ||
    num.length % 2 === 0 ||
    !num.every((item, i) =>
        i % 2 === 0
            ?/^-?\d+(\.\d+)?$/.test(item)
            : /^[+\-*/]$/.test(item)
    )
) {
    showError();
    return;
}

        for(let i=0; i<num.length; i++){
            if(num[i] === "*" || num[i] === "/"){
                let num1 = Number(num[i-1]);
                let num2 = Number(num[i+1]);

                let result;
                if(num[i] === "*"){
                    result = num1 * num2;
                }else {
                    result = num1/ num2;
                }

                num.splice(i-1 , 3 , result);
                i--;
            }
        }

        for(let i=0; i<num.length; i++){
            if(num[i] === "+" || num[i] === "-"){
                let num1 = Number(num[i-1]);
                let num2 = Number(num[i+1]);

                let result;
                if(num[i] === "+"){
                    result = num1 + num2;
                }else {
                    result = num1 - num2;
                }

                num.splice(i-1 , 3 , result);
                i--;
            }
        }
        if (num.length !== 1 || !Number.isFinite(Number(num[0]))) {
        showError();
        return;
    }

        ans.innerText = num[0];
        
       
        
    }else {
        if (ans.innerText === "0") {
            ans.innerText = "";
        }

        ans.innerText += value;
    }
});