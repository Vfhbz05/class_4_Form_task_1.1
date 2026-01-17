
import { useState, useRef} from 'react';
import styles from './App.module.css';

const sendData = (formData) => {
console.log(formData)
};



function App () {

	const checkFormValidity = (currentFormData, currentErrors) => {
    const allFieldsFilled = 
      currentFormData.email && 
      currentFormData.password1 && 
      currentFormData.password2;
    
    const noErrors = 
      !currentErrors.email && 
      !currentErrors.password1 && 
      !currentErrors.password2;
    
    const isValid = allFieldsFilled && noErrors;
    
    setIsFormValid(isValid);
    
    if (isValid && submitButtonRef.current) {
      setTimeout(() => {
        submitButtonRef.current.focus();
      }, 100);
    }
  };

	const [formData, setFormData] = useState({email:'',
		password1: '',
		password2:'',
	});
	const [errors, setErrors] = useState({});

	const [touched, setTouched] = useState({
		email: false,
		password1: false,
		password2: false,
	});
	const submitButtonRef = useRef(null);
	const [isFormValid, setIsFormValid] = useState(false);


	const onEmailChange = ({target}) => {
	const newEmail = target.value;

	setFormData(prev => {return{...prev, email: newEmail}});
	
	let emailError = null;
	
	if (!newEmail) {
    emailError = 'Email обязателен для заполнения';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newEmail)) {
    emailError = 'Должен быть символ "@", разрешены латинские буквы, цифры, точка, дефис и нижнее подчеркивание';
  };

  setErrors(prev =>{return {...prev, email: emailError}});
   
  checkFormValidity(
	{...formData, email: newEmail}, 
	{...errors,  email: emailError}
);
  };

    const validatePassword2 = (password1, password2) => {
    if (!password2) return 'Подтверждение пароля обязательно';
    if (password1 !== password2) return 'Пароли не совпадают';
    return null;
  };

  	const onPassword1Change = ({ target }) => {
    const newPassword = target.value;
    
    setFormData(prev => {return{...prev, password1: newPassword}});
	
	let password1Error = null;

    if (!newPassword) {
    password1Error = 'Пароль обязателен для заполнения';
  } else if (newPassword.length < 6) {
    password1Error = 'Пароль должен содержать минимум 6 символов'
  } else if (!/(?=.*[a-z])(?=.*[A-Z])/.test(newPassword)){
	password1Error = 'Пароль должен содержать хотя бы одну заглавную и одну строчную букву'
  } 
  const password2Error = validatePassword2(newPassword, formData.password2);
     
    setErrors(prev => {return {
      ...prev,
      password1: password1Error,
      password2: password2Error,
    }});

	checkFormValidity(
		{...formData, password1: newPassword},
		{...errors,  password1: password1Error, password2: password2Error}
	);
};

	const onPassword2Change = ({ target }) => {
		const newPassword2 = target.value;

		setFormData(prev => {return {...prev, password2: newPassword2}});

		const password2Error = validatePassword2(formData.password1, newPassword2);

		setErrors(prev =>{return {... prev, password2: password2Error}});

		checkFormValidity(
		{...formData, password2: newPassword2},
		{...errors, password2: password2Error}
		);
  };
  	const onSubmit = (e) => {
    e.preventDefault();
    
    if (!isFormValid) return;
    
    sendData(formData);
    
    setFormData({
      email: '',
      password1: '',
      password2: '',
    });

    setTouched({
      email: false,
      password1: false,
      password2: false,
    });

    setErrors({});
    setIsFormValid(false);
  };
  const onBlur = (field) => {
    setTouched(prev => { return {...prev, [field]: true}});
  };

return(<div className = {styles.app}>
	<h1 className = {styles.title}>Регистрация</h1>
	<form className = {styles.registrationForm} onSubmit = {onSubmit}>

		<label className = {styles.formLabel}>Email</label>
		<input 
		className={errors.email ? styles.error : ''}
		type = "email"
		value={formData.email}
		placeholder = "Почта"
		onChange = {onEmailChange}
		onBlur = {() => onBlur('email')}
		/>

		{errors.email && (<div className = {styles.errorMessage}>{errors.email}</div>)}

		<label className = {styles.formLabel}>Пароль</label>
		<input 
		className={errors.password1 ? styles.error : ''}
		type = "password"
		value={formData.password1}
		placeholder = "Пароль"
		onChange={onPassword1Change}
		onBlur={() => onBlur('password1')}
		/>

		{errors.password1  &&(<div className = {styles.errorMessage}>{errors.password1}</div>)}

		<label className = {styles.formLabel}>Повторите пароль</label>
		<input 
		className={errors.password2 ? styles.error : ''}
		type = "password"
		value={formData.password2}
		placeholder = "Повторный пароль"
		onChange={onPassword2Change}
        onBlur={() => onBlur('password2')}
		/>

		{errors.password2 && (<div className = {styles.errorMessage}>{errors.password2}</div>)}

		<button className={`${styles.sbmBtn} ${!isFormValid ? styles.disabled : ''}`} ref = {submitButtonRef} type = "submit" disabled = {!isFormValid}>Зарегистрироваться</button>
	</form>
  </div>
 );
};
export default App;
