# Customer Segmentation UI

**Live Demo:** [https://ui-project-eight-henna.vercel.app](https://ui-project-eight-henna.vercel.app)

This is a front-end web application that presents a professional dashboard for viewing different customer types. It is designed to practice building clean user interfaces and managing component data in React, creating a strong foundation for larger full-stack open-source projects.

## Screenshots

**Audience View (Cards 1-3):**
<img width="1502" height="778" alt="image" src="https://github.com/user-attachments/assets/c85915f4-2b8e-4d1e-8094-b31262c7c560" />


**Audience View (Cards 4-6):**
<img width="1500" height="772" alt="image" src="https://github.com/user-attachments/assets/7116738b-4f5b-487b-bc9d-af72d6c6c895" />


## Technical Details

This project focuses on keeping the code organized, reusable, and easy to update:

* **Data Management:** All the customer information (images and tags like "Satisfied" or "Underbanked") is stored in a single array inside the main `App.jsx` file. 
* **Component Props:** The data array is passed down to a separate `Section1` component. This keeps the main file clean and separates the logic from the visual layout.
* **Dynamic Rendering:** The app maps over the data array to automatically build a visual card for each user profile. If a new customer is added to the data list, a new card instantly appears on the screen without writing extra HTML.
* **Clean File Structure:** The code is split into specific folders (like `Components/Section1`) to keep styling and logic neatly separated.

## Built With

* **React:** The core library used to build the components and manage data passing.
* **CSS:** Custom styles handled in `index.css` to create the smooth horizontal scroll and modern card designs.
