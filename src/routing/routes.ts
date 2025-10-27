const AppRoutes = {
    BASE_PATH: '/',
    NOT_FOUND: '/404',
    SMTH_WRONG: '/505',
  
    // Authorization
    LOGIN: '/login',
    REGISTRATION: '/registration',
    FORGOT_PASSWORD: '/forgot-password',
    RESET_PASSWORD: '/reset-password',
  
    // MAIN
    HOME: '/home',
    MY_ASSIGNMENTS: '/my-assignments',
    ASSIGNMENT_DETAILS: '/my-assignments/:id',
    CHALLENGES: '/challenges',
    CREATE_CHALLENGE: '/challenges/create',
    EDIT_CHALLENGE: '/challenges/:id/edit',
    ASSIGN_CHALLENGE: '/challenges/:id/assign',
    REVIEW_ASSIGNMENTS: '/review-assignments',
    REVIEW_ASSIGNMENT_DETAILS: '/review-assignments/:id',

    // Design System
    COLORS: '/design/colors',

    // Examples
    EXAMPLES: '/examples',
};
  
export default AppRoutes;
  