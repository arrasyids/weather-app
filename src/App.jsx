import { useState } from 'react';
import axios from 'axios'
import background from './assets/backgroundw.jpg'


function App() {
  const [data, setData] = useState({});
  const [forecast, setForecast] = useState(null);
  const [location, setLocation] = useState('');

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${location}&units=metric&appid=d3a11a7bc5a0df4ebfa8d05bde7a733b`
  const urlForecast = `https://api.openweathermap.org/data/2.5/forecast?q=${location}&units=metric&appid=d3a11a7bc5a0df4ebfa8d05bde7a733b`;

  const dateBuilder = (d) => {
    let days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    let months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    return `${days[d.getDay()]}, ${d.getDate()} ${months[d.getMonth()]}`;
  };

  const [toastMessage, setToastMessage] = useState('')
  const showtoast = (message) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(''),3000);
  };

  const searchlocation = (event) => {
    if (event.key === 'Enter') {
      axios.get(url).then((response) => {
        setData(response.data);
        // console.log(response.data)
      })
      .catch((err) => {
        showtoast("City not found!");
      });
      axios.get(urlForecast).then((response) => {
        setForecast(response.data);
      })
      .catch((err) => {
        console.log("Forecast error:", err);
      });
      setLocation('')
    }
  };

  const formatTime = (unixTimestamp) => {
    if (!unixTimestamp) return '--:--'

    const date = new Date (unixTimestamp * 1000);

    return date.toLocaleTimeString('en-GB' , {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div
      className="min-h-screen w-full bg-cover bg-center flex flex-col items-center p-8 text-white font-sans"
      style={{backgroundImage: `url('${background}')`}}
    >
      <div className="w-full max-w-md mt-10">
        <input 
          type="text"
          value={location}
          onChange={(event) => setLocation(event.target.value)}
          onKeyDown={searchlocation}
          placeholder="Search City..."
          className="w-full bg-white/20 backdrop-blur-md border border-white/30 rounded-full px-6 py-3 outline-none placeholder:text-white/70 shadow-lg focus:ring-2 focus:ring-white/50 transition-all"
        
        />
      </div>

      {data.name ? (
      <>
        <div className="w-full max-w-6xl mt-20 flex flex-col md:flex-row justify-between items-center gap-12">

          <div className="text-right self-start">
            <h1 className="text-7xl font-bold drop-shadow-2xl">{data.name}, {data.sys?.country}</h1>
            <p className="text-2xl mt-2 opacity-90 font-light">{dateBuilder(new Date())}</p>

            <div className="flex items-center mt-10 gap-6">
              <span className="text-[120px] font-thin leading-none">{data.main ? `${data.main.temp.toFixed()}°` : null}</span>
              <div className="text-2xl">
                <p className="font-medium">{data.weather ? data.weather[0].description : null}</p>
                <p className="opacity-70 text-lg">Feels like {data.main?.feels_like.toFixed()}°</p>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-[40px] p-10 shadow-2xl w-full md:max-w-md">
            <div className="grid grid-cols-2 gap-y-10 gap-x-8">

              <div className="text-center">
                <p className="text-sm uppercase tracking-widest opacity-60 mb-1">High</p>
                <p className="text-2xl font-semibold">{data.main?.temp_max.toFixed()}°</p>
              </div>

              <div className="text-center">
                <p className="text-sm uppercase tracking-widest opacity-60 mb-1">wind</p>
                <p className="text-2xl font-semibold">{data.wind?.speed}<span className="text-sm ml-1 font-normal">mph</span></p>
              </div>

               <div className="text-center">
                <p className="text-sm uppercase tracking-widest opacity-60 mb-1">low</p>
                <p className="text-2xl font-semibold">{data.main?.temp_min.toFixed()}°</p>
              </div>

              <div className="text-center">
                <p className="text-sm uppercase tracking-widest opacity-60 mb-1">humidity</p>
                <p className="text-2xl font-semibold">{data.main?.humidity.toFixed()}%</p>
              </div>

              <div className="text-center">
                <p className="text-sm uppercase tracking-widest opacity-60 mb-1">sunrise</p>
                <p className="text-2xl font-semibold">{data.sys ? formatTime(data.sys.sunrise) : '--:--'}</p>
              </div>

              <div className="text-center">
                <p className="text-sm uppercase tracking-widest opacity-60 mb-1">sunset</p>
                <p className="text-2xl font-semibold">{data.sys ? formatTime(data.sys.sunset) : '--:--'}</p>
              </div>
            </div>
          </div>
        </div>
        {forecast && (
          <div className="w-full max-w-6xl mt-12 overflow-x-auto pb-4 scrollbar-hide animation-in fade-in duration-700">
            <div className="flex gap-4">
              {forecast.list.slice(0,8).map((item,index) => (
                <div key={index} className="min-w-[110px] bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-4 text-center">
                  <p className="text-sm opacity-70">
                    {new Date(item.dt*1000).toLocaleTimeString([], {hour: '2-digit', minute: '2-digit', hour12: false})}
                  </p>
                  <img 
                    src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`}
                    className="w-12 h-12 mx-auto"
                    alt="icon"
                  />
                  <p className="text-sm opacity-70">{(item.pop*100).toFixed()}% rain</p>
                  <p className="text-xl font-bold">{item.main.temp.toFixed()}°</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </>

      ) : (
        <div className="mt-40 text-center">
          <h2 className="text-3xl font-light opacity-70">Enter a city to see the weather.</h2>
        </div>
      )}
      {toastMessage && (
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50 animate-in slide-in-from-bottom-10 duration-300">
          <div className="bg-red-500/80 backdrop-blur-md text-white px-6 py-3 rounded-full shadow-2xl border border-white/20 flex items-center gap-3">
          <span className="text-xl">⚠️</span>
          <p className="font-medium">{toastMessage}</p>
          </div>
        </div>
      )}
    </div>
  );
}
export default App