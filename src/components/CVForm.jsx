import { useState } from 'react'

//name, email and phone number

function FormInput({name = 'input', className = "regularInput", type = 'text', placeholder = 'Enter Input',  ...rest }){
    return ( 
        <input key={name}  name={name} className = {className} type={type} placeholder = {placeholder} {...rest}/>
    );
}

function BasicInfoForm({name = 'basicInfo', data = null}){
    return (
        <div key = {name}>
            <FormInput name = 'FirstName' type = 'text' placeholder = 'Enter First Name' defaultValue = {data?.["FirstName"]} />
            <FormInput name = 'LastName' type = 'text' placeholder = 'Enter Last Name'  defaultValue = {data?.["LastName"]}/>
            <FormInput name = 'Email' type = 'email' placeholder = 'Enter Email'  defaultValue = {data?.["Email"]}/>
            <FormInput name = 'telephone' type = 'tel' placeholder = 'Enter Phone Number' defaultValue = {data?.["telephone"]}/>
        </div>
    );
}


function AddEducationInfo({data = null}){
    return (
        <div name = 'SchoolInfoDiv'>
            <div className="HighschoolDiv">
                <label htmlFor='HighSchoolName' className='SchooLabel'>High School Name</label>
                <FormInput name = 'HighSchoolName' className="schoolInput" type = 'text' placeholder = 'Highschool Name' defaultValue = {data?.['HighSchoolName']} />
                <label htmlFor='HighSchoolStartDate' className='SchooLabel'>Start Date</label>
                <FormInput name = 'HighSchoolStartDate' className="schoolCalInput" type = 'date' defaultValue = {data?.['HighSchoolStartDate']}/>
                <label htmlFor='HighSchoolEndDate' className='SchooLabel'>End Date</label>
                <FormInput name = 'HighSchoolEndDate' className="schoolCalInput" type = 'date' defaultValue = {data?.['HighSchoolEndDate']}/>
            </div>
            <div className="CollegeDiv">
                <label htmlFor='CollegeName' className='SchooLabel'>College Name</label>
                <FormInput name = 'CollegeName' className="schoolInput" type = 'text' placeholder = 'College Name' defaultValue = {data?.['CollegeName']}/>
                <label htmlFor='CollegeStartDate' className='SchooLabel'>Start Date</label>
                <FormInput name = 'CollegeStartDate' className="schoolCalInput" type = 'date' defaultValue = {data?.['CollegeStartDate']}/>
                <label htmlFor='CollegeEndDate' className='SchooLabel'>End Date</label>
                <FormInput name = 'CollegeEndDate' className="schoolCalInput" type = 'date' defaultValue = {data?.['CollegeEndDate']}/>
            </div>
        </div>
    );
}

function AddWorkInfo({data}){
    let workFormArray = data ? getWorkPlaces(data) : null;
    const [numWorkForms, setNumWorkForms] = workFormArray == null ? useState(1) : useState(workFormArray.length);
    console.log(data); 
    
    let addWorkForms = () => {
        let numWork = numWorkForms;
        setNumWorkForms(numWork + 1);
    }
    console.log(workFormArray); 
    return (<div key = 'WorkInfo' name = 'WorkInfo'>
        {
        Array.from({ length: numWorkForms }, (_, i) => i).map((index) =>{ 
            return <div className='workPlaceDiv'>
                <label htmlFor={'WorkPlaceName' + index}>Work Place Name</label><FormInput key = {'WorkPlaceName' + index} name = {'WorkPlaceName' + index} className="workTextInput" type = 'text' placeholder = 'Place you worked' defaultValue = { data?.['WorkPlaceName' + index]}/>
                <label htmlFor={'Position' + index}>Last Position Held</label><FormInput key = {'Position' + index} name = {'Position' + index} className="workTextInput" type = 'text' placeholder = 'Last Position Held' defaultValue = {data?.['Position' + index]}/>
                <label htmlFor={'WorkStartDate' + index}>Start Date</label><FormInput key = {'WorkStartDate' + index} name = {'WorkStartDate' + index} className="workCalInput" type = 'date' defaultValue = {data?.['WorkStartDate' + index]}/>
                <label htmlFor={'WorkEndDate' + index}>End Date</label><FormInput key = {'WorkEndDate' + index} name = {'WorkEndDate' + index} className="workCalInput" type = 'date' defaultValue = {data?.['WorkEndDate' + index]}/>
            </ div>
        })

    }
        <button name = 'AddWorkExperience' type = 'button' onClick={addWorkForms}>+ Add Work Experience</button>
    </div>);
}

function getWorkPlaces(data){
    let notEnded = true;
    let arrayIndexs = [];
    let count = 0;
    while(notEnded){
        if(data['WorkPlaceName' + count] != undefined){
            arrayIndexs.push(count);
            count++;
        }
        else{
            notEnded = false;
        }
    }
    return arrayIndexs;
}


function CompleteForm(){
    const [submitted, setSubmitted] = useState({ data: null ,submit:false});

    const handleSubmit = (e) => {
        if(submitted.submit == false)
        {
            e.preventDefault(); // stop page reload
            const fd = new FormData(e.currentTarget);
            const data = Object.fromEntries(fd.entries());
            // { FirstName: "...", WorkPlaceName0: "...", ... }
            setSubmitted({data:data , submit: true});
        }else{
            const data = { data: submitted.data , submit: false};
            setSubmitted(data);
        }
    };
    const workplaces = submitted?.submit && submitted?.data
        ? getWorkPlaces(submitted.data)
        : [];
    return (
        <>
        {!submitted.submit && <form action="" id="jobApplication" onSubmit={handleSubmit}>
            <BasicInfoForm data = {submitted.data}/>
            <AddEducationInfo  data = {submitted.data}/>
            <AddWorkInfo data = {submitted.data} />
            <input type="submit" value="Submit Form" id="formSubmitButton" />
        </form>}
        {submitted.submit && (
        <section style={{ marginTop: 16 }}>
          <h3>Submitted data</h3>
          {
            <ul> Basic Info
                <li key = {'FirstName'}>
                    {'First Name: ' + submitted.data['FirstName']}
                </li>
                <li key = {'LastName'}>
                    {'Last Name: ' + submitted.data['LastName']}
                </li>
                <li key = {'Email'}>
                    {'Email: ' + submitted.data['Email']}
                </li>
                <li key = {'telephone'}>
                    {'Telephone: ' + submitted.data['telephone']}
                </li>
            </ul>
          }
          {
            <ul> HighSchool Info
                <li key = {'HighSchoolName'}>
                    {'HighSchool Name: ' + submitted.data['HighSchoolName']}
                </li>
                <li key = {'HighSchoolStartDate'}>
                    {'HighSchool Start Date: ' + submitted.data['HighSchoolStartDate']}
                </li>
                <li key = {'HighSchoolEndDate'}>
                    {'HighSchool End Date: ' + submitted.data['HighSchoolEndDate']}
                </li>
            </ ul>
            
          }
          {
            <ul> College Info
                <li key = {'CollegeName'}>
                    {'College Name: ' + submitted.data['CollegeName']}
                </li>
                <li key = {'CollegeStartDate'}>
                    {'College Start Date: ' + submitted.data['CollegeStartDate']}
                </li>
                <li key = {'CollegeEndDate'}>
                    {'College End Date: ' + submitted.data['CollegeEndDate']}
                </li>
            </ ul>
          }
        {workplaces.map(i => (
                <ul> Work Experience
                    <li key={'WorkPlaceName' + i} name={'WorkPlaceName' + i}>{'Work Place: ' + submitted.data['WorkPlaceName' + i]}</li>
                    <li key={'Position' + i} name={'Position' + i}>{'Position: ' + submitted.data['Position' + i]}</li>
                    <li key={'WorkStartDate' + i} name={'WorkStartDate' + i}>{ 'Start Date: ' +  submitted.data['WorkStartDate' + i]}</li>
                    <li key={'WorkEndDate' + i} name={'WorkEndDate' + i}>{'End Date: ' + submitted.data['WorkEndDate' + i]}</li>
                </ul>
        ))}
        <button type='button' onClick={handleSubmit}>Edit</ button>
        </section>
      )}
      </>
    );
}

export default CompleteForm;