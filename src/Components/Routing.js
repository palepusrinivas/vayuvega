import React from 'react'
import { Route, Routes, Navigate } from 'react-router-dom'
import Home from './Home';
import AboutUs from './AboutUs ';
import TrainigProgram from './TrainigProgram';
import StudentPilotLicense from './StudentPilotLicense';
import PrivatePilotLicense from './PrivatePilotLicense';
import CommericalPilotLicense from './CommericalPilotLicense';
import ExamFormatRegulation from './ExamFormatRegulation';
import PPLExamFormat from './PPLExamFormat';
import CPLExamFormat from './CPLExamFormat';
import OurFleet from './OurFleet';
import SingleEngineAircraft from './SingleEngineAircraft';
import TwinEngineAircraft from './TwinEngineAircraft';
import ContactUs from './ContactUs';
import Blogs from './Blogs';
import Redirect from './Redirect';

const Routing = () => {
  
  return (
    <Routes>
      {/* Redirect routes - add at the top for redirect functionality */}
      <Route path='/redirect' element={<Redirect to="/" delay={1000} />} />
      
      {/* Main routes */}
      <Route path='/' element={<Home />} />
      <Route path='/AboutUs' element={<AboutUs />} />
      <Route path='/TrainingProgram' element={<TrainigProgram />} />
      <Route path='/StudentPilotLicense' element={<StudentPilotLicense />} />
      <Route path='/PrivatePilotLicense' element={<PrivatePilotLicense />} />
      <Route path='/CommericalPilotLicense' element={<CommericalPilotLicense />} />
      <Route path='/ExamFormatRegulation' element={<ExamFormatRegulation />} />
      <Route path='/PPLExamFormat' element={<PPLExamFormat />} />
      <Route path='/CPLExamFormat' element={<CPLExamFormat />} />
      <Route path='/OurFleet' element={<OurFleet />} />
      <Route path='/SingleEngineAircraft' element={<SingleEngineAircraft />} />
      <Route path='/TwinEngineAircraft' element={<TwinEngineAircraft />} />
      <Route path='/ContactUs' element={<ContactUs />} />
      <Route path='/Blogs' element={<Blogs />} />
      
      {/* Catch-all redirect - redirects unknown routes to home */}
      <Route path='*' element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default Routing