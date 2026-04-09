import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './Layout';
import StatsView from './StatsView';
import CompanyManagement from './CompanyManagement';
import QuestionBank from './QuestionBank';
import FeedbackMonitor from './FeedbackMonitor';
import PlacementData from './PlacementData';

// Inside your Routes:

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<StatsView />} />
          <Route path="companies" element={<CompanyManagement />} />
          {/* Path for clicking Sidebar -> Question Bank */}
          <Route path="questions" element={<QuestionBank />} />
          {/* Path for clicking Company Card -> View Material */}
          <Route path="questions/:companyName" element={<QuestionBank />} />
          <Route path="feedback" element={<FeedbackMonitor />} />
          <Route path="placement-data" element={<PlacementData />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;