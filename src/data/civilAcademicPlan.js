// Civil Engineering academic organization requested for Engineering Hub.
// Subject names follow the user's supplied curriculum. Year 1 is intentionally
// left unpopulated until the official JHCSC first-year subject list is provided.

export const civilAcademicPlan = [
  {
    year: 'Second Year',
    terms: [
      {
        semester: 'First Semester',
        subjects: [
          'Differential Equations',
          'Computer-Aided Drafting',
          'Statics of Rigid Bodies',
          'Fundamentals of Surveying',
          'Engineering Economy',
          'Environmental Science'
        ]
      },
      {
        semester: 'Second Semester',
        subjects: [
          'Engineering Data Analysis',
          'Dynamics of Rigid Bodies',
          'Mechanics of Deformable Bodies',
          'Geology for Civil Engineers',
          'Construction Materials and Testing'
        ]
      }
    ]
  },
  {
    year: 'Third Year',
    terms: [
      {
        semester: 'First Semester',
        subjects: [
          'Numerical Solutions to CE Problems',
          'Structural Theory',
          'Highway and Railroad Engineering',
          'Engineering Management',
          'Engineering Utilities 1',
          'Engineering Utilities 2'
        ]
      },
      {
        semester: 'Second Semester',
        subjects: [
          'Building System Design',
          'Principles of Steel Design',
          'Principles of Reinforced/Prestressed Concrete',
          'Hydraulics',
          'Hydrology',
          'CE Laws, Ethics and Contracts',
          'CE Correlation 1'
        ]
      },
      {
        semester: 'Summer',
        subjects: ['On-the-Job Training (OJT)']
      }
    ]
  },
  {
    year: 'Fourth Year',
    terms: [
      {
        semester: 'First Semester',
        subjects: [
          'Geotechnical Engineering',
          'Transportation Engineering',
          'CE Project 1',
          'Foundation Engineering',
          'Seminar and Fieldtrips',
          'Project Cost and Management',
          'Construction Cost Engineering',
          'Computer-Aided Drafting 2'
        ]
      },
      {
        semester: 'Second Semester',
        subjects: [
          'CE Project 2',
          'Quantity Surveying',
          'Construction Method and Project Management',
          'CE Correlation 2',
          'Advanced Construction Methods and Equipment',
          'Database Management in Construction',
          'Construction Occupational Safety and Health'
        ]
      }
    ]
  }
];

export const civilFirstYearCurriculumStatus = {
  status: 'awaiting-official-subject-list',
  note: 'Add the official JHCSC Civil Engineering first-year subjects for both semesters before publishing this section.'
};
