/* eslint-disable eqeqeq */
/* eslint-disable react-hooks/exhaustive-deps */
import './App.css';
import { createTheme , ThemeProvider } from '@mui/material';
// MATERIAL UI COMPONENT
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import CloudIcon from '@mui/icons-material/Cloud';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';

// REACT
import { useEffect, useState } from 'react';

// EXTERNAL LIBRARY
import axios from 'axios';
import moment from 'moment/moment';
import 'moment/min/locales'
import { useTranslation } from 'react-i18next';


// IMPORT REDUX
import { useSelector , useDispatch } from 'react-redux';
import { changeResult } from './weatherApiSlice';
import { fetchWeather } from './weatherApiSlice';

moment.locale('ar')

const theme = createTheme({
  typography : {
    fontFamily : ["IPM"]
  }
})
let cancelAxios = null
function App() {
  // REDUX CODE
  const dispatch = useDispatch();

  const isLoading = useSelector((state) => {
    return state.weather.isLoading
  })

  const temp = useSelector((state) => {
    return state.weather.weather
  })

  const { t, i18n } = useTranslation();

  // ====== STATES ======

  const [dateAndTime , setDateAndTime] = useState('')

  const [local , setLocal] = useState('ar');

    // ====== EVENT HANDLERS ======

    function handelLanguageClick(){
      if(local == 'en'){
        setLocal('ar')
        i18n.changeLanguage('ar')
        moment.locale('ar')
      }else {
        setLocal('en')
        i18n.changeLanguage('en')
        moment.locale('en')
      }
      setDateAndTime(moment().format('llll'));
    }
  useEffect(() => {

    // dispatch(changeResult())
    dispatch(fetchWeather())

    i18n.changeLanguage('ar')
  } , [])

  useEffect(() => {
    setDateAndTime(moment().format('llll'));
  } ,[])

  return (
    <div className="App">
      <ThemeProvider theme={theme}>
        <Container maxWidth="sm" >
            {/*    CONTENT CONTAINER   */}
          <div style={{
            height : '100vh', 
            display : 'flex', 
            justifyContent : 'center',
            alignItems : 'center',
            flexDirection : 'column'
            }}>
            {/* CARD */}
            <div 
            dir={local == "ar" ? "rtl" : "ltr"}
            style={{
              width : '100%',
              background : 'rgb(28 52 91 / 36%)' ,
              color : 'white', 
              padding : '10px', 
              borderRadius : '15px' , 
              boxShadow : '0px 11px 1px rgba(0,0,0,0.05)'}}>
              {/* CONTENT */}
              <div>
                {/* CITY & TIME */}
                <div 
                dir={local == "ar" ? "rtl" : "ltr"}
                style={{
                  display : 'flex' , 
                  alignItems : 'end' , 
                  justifyContent : 'start'
                  }}>
                  <Typography variant="h2" 
                  style={{
                    marginRight  :'20px',
                    fontWeight : '600'
                    }}>
                    {t('Egypt')}
                  </Typography>

                  <Typography variant="h5" style={{marginRight  :'40px'}}>
                    {dateAndTime}
                  </Typography>
                </div>
                {/*== CITY & TIME ==*/}
                <hr/>
                {/* CONTAINER OF DEGREE + CLOUD ICON */}
                <div style={{display : "flex" , justifyContent : 'space-around'}}>
                {/* DEGREE & DESCRPTION */}
                <div>
                  {/* TEMP  */}
                  <div 
                  style={{
                    display : 'flex' , 
                    justifyContent : 'center', 
                    alignItems : 'center'
                    }}>

                      {isLoading ? <CircularProgress style={{color : 'white'}}/> : "" }
                    
                    <Typography variant="h1" style={{textAlign : 'right'}}>
                      {temp.number}
                    </Typography>
                    <img src={temp.icon} />
                  </div>
                  {/*== TEMP ==*/}
                  <Typography variant="h6">
                    {t(temp.description)}
                  </Typography>
                  {/* MAIN & MAX */}
                  <div 
                  style={{
                    display : 'flex',
                    justifyContent : 'space-between',
                    alignItems : 'center'
                  }}>
                    <h5> {t('min')} : {temp.min} </h5>
                    <h5 style={{margin : '0px 5px'}}> | </h5>
                    <h5> {t('max')} : {temp.max} </h5>
                  </div>
                  {/*== MAIN & MAX ==*/}
                </div>
                {/*== DEGREE & DESCRPTION ==*/}
                <CloudIcon style={{fontSize : '200px'}} />
                </div>
                {/*== CONTAINER OF DEGREE + CLOUD ICON ==*/}
              </div>
              {/*== CONTENT ==*/}
            </div>
            {/* == CARD == */}
            {/* TRANSLATION CONTAINER */}
            <div 
            dir='rtl'
            style={{
              display : 'flex',
              justifyContent : 'end',
              width : '100%',
              marginTop : '20px' ,
            }}>
              <Button
              onClick={handelLanguageClick}
              variant="text"
              style={{color : 'white', 
              background : 'rgb(28 52 230 / 36%)'
              }}>
                {local == 'en' ? "ARABIC" : 'إنجليزي'}
              </Button>
            </div>
            {/*== TRANSLATION CONTAINER ==*/}
          </div>
            {/*== CONTENT CONTAINER ===*/}
      </Container>
      </ThemeProvider>
    </div>
  );
}

export default App;
