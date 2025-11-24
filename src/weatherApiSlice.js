
import axios from 'axios';
import { createSlice , createAsyncThunk } from "@reduxjs/toolkit";


export const fetchWeather = createAsyncThunk('weatherApi/fetchWeather' , async() => {
        const response = await axios
                .get('https://api.openweathermap.org/data/2.5/weather?lat=30.0&lon=31.2&appid=1b05700b69067ee72eefe8e2c863feaf', 
                
                )
                const responseTemp = Math.round(response.data.main.temp - 273.15);
                const min = Math.round(response.data.main.temp_min -273.15 );
                const max = Math.round(response.data.main.temp_max -273.15 );
                const description = response.data.weather[0].description;
                const icon = response.data.weather[0].icon

                return { number :  responseTemp , min , max , description ,  icon :  `https://openweathermap.org/img/wn/${icon}@2x.png`}
})

const weatherApiSlice = createSlice({
    name : 'weatherApi',

    initialState : {
        result : 'empty',
        weather : {},
        isLoading : false,
    },

    reducers : {
        changeResult : (state , action) => {
            state.result = 'changed'
        }
    },
    extraReducers(builder){
        builder.addCase( fetchWeather.pending , (state , action) => {
            state.isLoading = true;
        }).addCase(fetchWeather.fulfilled , (state , action) => {
            state.isLoading = false;
            console.log(state , action)
            state.weather = action.payload;
        }).addCase(fetchWeather.rejected , (state , action) => {
            state.isLoading = false;
        })
    }

})


export const {changeResult} = weatherApiSlice.actions;
export default weatherApiSlice.reducer