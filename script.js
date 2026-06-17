let target="Hyderabad"
let tempeartureField=document.querySelector(".temp")
let locationField=document.querySelector(".time_location p")
let dateandtimeField=document.querySelector(".time_location span")
let weatherField=document.querySelector(".condition p")
let searchField=document.querySelector(".search_area")
let searchButton=document.querySelector(".search_button")
let form=document.querySelector("form")
searchButton.addEventListener("click",searchFunction)

let fetchresults=async (place)=>{
    let res=await fetch(`https://api.weatherapi.com/v1/current.json?key=af674fe673684242ab8152005251812&q=${place}&aqi=yes`)
    let data=await res.json()
    console.log(data)
    let location=data.location.name
    let time=data.location.localtime
    let temp=data.current.temp_c;
    let condition=data.current.condition.text
    updateDetails(temp,location,time,condition)
}

function searchFunction(e){
    e.preventDefault()
    target=searchField.value
    fetchresults(target)
}

let updateDetails=(temp,location,time,condition)=>{
    let splitDate=time.split(" ")[0]
    let splitTime=time.split(" ")[1]
    let currentDay=getDayName(new Date(splitDate).getDay())
    tempeartureField.innerText=temp+"℃"
    locationField.innerText=location
    dateandtimeField.innerText=`${splitDate} ${splitTime} ${currentDay}`
    weatherField.innerText=condition
}

let getDayName=(num)=>{
    switch(num){
        case 0:
            return 'Sunday'
        case 1:
            return 'Monday'
        case 2:
            return 'Tuesday'
        case 3:
            return 'Wednesday'
        case 4:
            return 'Thursday'
        case 5:
            return 'Friday'
        case 6:
            return 'Saturday'
    }
}