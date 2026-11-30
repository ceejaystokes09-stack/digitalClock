const clockDisplay = document.getElementById("time")

function getTime(){
	const date = new Date()
	const hours = String(date.getHours()).padStart(2,"0")
	const minutes = String(date.getMinutes()).padStart(2,"0")
	const seconds = String(date.getSeconds()).padStart(2,"0")
	const milliseconds = String(date.getMilliseconds()).padStart(2,"0").slice(0,2)
	return [hours, minutes, seconds, milliseconds]
}


function updateClock(){
	const [hours, minutes, seconds, milliseconds] = getTime()
	const stringDate = `${hours}:${minutes}:${seconds}:${milliseconds}`
	//console.log(stringDate)
	
	clockDisplay.textContent = stringDate
	requestAnimationFrame(updateClock)
}

requestAnimationFrame(updateClock)

