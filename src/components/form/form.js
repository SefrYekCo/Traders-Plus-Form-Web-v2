
import React, { useState } from "react";
import {useNavigate} from "react-router-dom"
import styles from "./form.module.css";
import tradersplus from "../../images/icon_transparent.png";
import kian from "../../images/kian.jpg";
import axios from "axios";
import {toast} from 'react-toastify';


const Form = () => {

    const url = process.env.REACT_APP_MODE === 'development' ? "http://94.182.191.37:4001/create" : "http://185.208.175.105:4001/create";

    const navigate = useNavigate();

    const [data ,setData] = useState({
        name:"",
        phoneNumber:"",
        mobileNumber:"",
        age:"",
        quantity:"",
        term:""
    })

    const changeHandler = (e) => {
        if(e.target.name === "mobileNumber" || e.target.name === "phoneNumber"){
            if(e.target.value.length > 11) return toast.warn("شماره تماس نباید بیشتر از 11 کاراکتر باشد")    
        }

        setData({...data ,[e.target.name]:e.target.value})
    }

    const confirm = async (e) => {
        e.stopPropagation()
        console.log(data);
        console.log(process.env.REACT_APP_MODE);
            if(data.name.length === 0) return toast.warn("نام اجباری میباشد")
            if(data.mobileNumber.length === 0) return toast.warn("شماره همراه اجباری میباشد")

            const info = {
                name:data.name,
                phoneNumber:data.phoneNumber,
                mobileNumber:data.mobileNumber,
                age:data.age,
                quantity:data.quantity,
                term:data.term
            }

        const res = await axios.post(url , info)
        console.log(res);
        if(res.status > 300){
            return toast.error("خطا در ارسال اطلاعات")
        }
        
        if(res.data.status !== 200){
            return toast.error(res.data.message)
        }

        setData({
            name:"",
            phoneNumber:"",
            mobileNumber:"",
            age:"",
            quantity:"",
            term:""
        })
        console.log(res.data);
        toast.success(res.data.message)
        return navigate("/result" ,{
            replace:true,

        })
        
    }

    

    return ( 
        
    <form className={styles.form}>
          <div className={styles.deviceLogoContainer}>
            <img src={tradersplus} alt="tradersplus_logo" />        
            <img src={kian} alt="kianlogo" className={styles.kian} />
          </div>
        <div className={styles.secondContainer}>
            
        <div className={styles.contentContainer}>
           <p>
            همکاری مشترک گروه مالی کیان و اپلیکیشن تریدرز پلاس جهت کمک و مشاوره سرمایه گذاری با کسب بالاترین سود برای کاربران
           </p>
           <p>
            در صورت تمایل به برگزاری جلسه حضوری در محل گروه مالی کیان و یا به صورت تلفنی خواهشمند است فرم مربوطه را تکمیل نمایید
           </p>
        </div>
        <div className={styles.inputsContainer}>
            <div>
                <p> *نام و نام خانوادگی</p>
                <input type="text" name="name" value={data.name} onChange={changeHandler}  />
            </div>
            <div>
                <p> *تلفن همراه</p>
                <input type={"number"}   name="mobileNumber" value={data.mobileNumber} onChange={changeHandler} placeholder={"مثال :  09121234567"} />
            </div>
            <div>
                <p>تلفن ثابت</p>
                <input type={"number"} maxLength={"11"} pattern="[0-9]" name="phoneNumber" value={data.phoneNumber} onChange={changeHandler} placeholder={"مثال :  02112345678"} />
            </div>
        </div>
        <h3> : سن</h3>
        <div className={styles.firstRadioContainer} >
            <div>
                <input type={"radio"} id="less" name="age" value="less than 30" onChange={changeHandler} />
                <label>کمتر از ۳۰ سال</label>               
            </div>
            <div>
                <input type={"radio"} name="age" value="between 30 and 40" onChange={changeHandler} />
                <label>بین ۳۰ تا۴۰ سال</label>
            </div>
            <div>
                <input type={"radio"} name="age" value="more than 40" onChange={changeHandler} />
                <label> بیش از ۴۰ سال </label>              
            </div>
        </div>

        <h3> : مبلغ سرمایه گزاری</h3>
        <div className={styles.secondRadioContainer}>
            <div>
                <input type={"radio"} name="quantity" value="less than 100 million toman" onChange={changeHandler} />
                <label>کمتر از ۱۰۰ میلیون تومان </label>
            </div>
            <div>
                <input type={"radio"} name="quantity" value="between 100 and 500 million toman" onChange={changeHandler} />
                <label>بین ۱۰۰ تا۵۰۰ میلیون تومان</label>
            </div>
            <div>
                <input type={"radio"} name="quantity" value="more than 500 million toman" onChange={changeHandler} />
                <label> بیش از ۵۰۰ میلیون تومان </label> 
            </div>
        </div> 

        <h3> : مدت سرمایه گزاری </h3>
            <div className={styles.thirdRadioContainer}>
                <div>
                    <input type={"radio"} name="term" value="short term" onChange={changeHandler}  />
                    <label> کوتاه مدت (تا ۶ ماه)</label>
                </div>
                <div>
                    <input type={"radio"} name="term" value="mid term" onChange={changeHandler} />
                    <label>میان مدت (۶ ماه تا یک سال) </label>
                </div>
                <div>
                    <input type={"radio"} name="term" value="long term" onChange={changeHandler} />
                    <label>  بلند مدت (یکسال تا ۳ سال)</label> 
                </div>
            </div>
            <div  className={styles.btnContainer}>
                <button type={"button"} onClick={confirm} > ارسال </button>
            </div>
        </div>
        <img src={kian} alt="kianlogo" className={styles.kianLogo} />
    </form>
        
     );
}
 
export default Form;