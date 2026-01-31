let monthCoast = 350
let months = +prompt('please enter number of months')

let finalCost = monthCoast * months


document.writeln('monthsCoast = ' + finalCost)
if (months >= 6) {
    if(months >= 12){
        let discount = finalCost * 15 / 100
        finalCost = finalCost - discount
        document.writeln("discount is = " + discount)
       
    }else{
        discount = finalCost * 10 / 100
        finalCost = finalCost - discount
        document.writeln("discount = " + discount)
    }
}else{
    document.writeln("final = " + finalCost)
}

let privat = confirm('do you want personal training?')
if (privat == true) {
    finalCost = finalCost + 200 
    document.writeln('coast after personal training =' + finalCost)
}
let vat = finalCost * 14/100 
finalCost = finalCost + vat 
document.writeln('vat = ' +vat)
document.writeln('total =' + finalCost)