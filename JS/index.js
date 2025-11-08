let search = document.getElementById('search')
let daysTable = document.getElementById('daysTable')

async function searchCountry(e) {
    let data = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=b9c0cb63e12f4714bca115644250307&q=${e}&days=3`);
    let result = await data.json();
    console.log(result);
    getCurrentDay(result.location, result.current)
    getAnotherDays(result.forecast.forecastday)
}

search.addEventListener('keyup', function (e) {
    searchCountry(e.target.value);
})
searchCountry('cairo');

var days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
var months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

function getCurrentDay(c, t) {
    if (t != null) {
        let date = new Date(t.last_updated.replace(" ", "T"));
        let currentDay = `
                <div class="theCurrentDay col-lg-4 p-0">
                    <div class="d-flex dayHeader" style="background-color: #2D303D;">
                        <div class="theDay">${days[date.getDay()]}</div>
                        <div class="ms-auto theMonth">${date.getDate() + months[date.getMonth()]}</div>
                    </div>
                    <div class="dayContent">
                        <div class="theCity">${c.name}</div>
                        <div class="">
                            <div class="theDegree">${t.temp_c}<sup>o</sup>C</div>
                            <div class="conditionIcon">
                                <img src="https:${t.condition.icon}" alt="" width="90">
                            </div>
                        </div>
                        <div class="theWeather">${t.condition.text}</div>
                        <span><i class="fa-solid fa-umbrella"></i> 20%</span>
                        <span><i class="fa-solid fa-wind"></i> 18 Km/H</span>
                        <span><i class="fa-regular fa-compass"></i> East</span>
                    </div>
                </div>
        `
        daysTable.innerHTML = currentDay;
    }

}

function getAnotherDays(a) {
    let anotherDay = '';
    for (var i = 1; i < a.length; i++) {
        let date = new Date(a[i].date.replace(" ", "T"));
        let nameofDay = days[date.getDay()];

        if (i === 2) {
            anotherDay += `
                <div class="theNextDay col-lg-4 text-center p-0" style="background-color: #323544;">
                    <div class="dayHeader" style="background-color: #2D303D;">
                        <div class="theDay">${nameofDay}</div>
                    </div>
                    <div class="dayContent">
                        <div class="conditionIcon mb-3">
                            <img src="https:${a[i].day.condition.icon}" alt="" width="48">
                        </div>
                        <div class="theDegree">${a[i].day.maxtemp_c}<sup>o</sup>C</div>
                        <small>${a[i].day.mintemp_c}<sup>o</sup></small>
                        <div class="theWeather">${a[i].day.condition.text}</div>
                    </div>
                </div>
            `
        }

        else {
            anotherDay += `
                <div class="theNextDay col-lg-4 text-center p-0">
                    <div class="dayHeader" style="background-color: #222530;">
                        <div class="theDay">${nameofDay}</div>
                    </div>
                    <div class="dayContent">
                        <div class="conditionIcon mb-3">
                            <img src="https:${a[i].day.condition.icon}" alt="" width="48">
                        </div>
                        <div class="theDegree">${a[i].day.maxtemp_c}<sup>o</sup>C</div>
                        <small>${a[i].day.mintemp_c}<sup>o</sup></small>
                        <div class="theWeather">${a[i].day.condition.text}</div>
                    </div>
                </div>
        `
        }
    }
    daysTable.innerHTML += anotherDay;
}
