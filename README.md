## How to Build the Component Library from Start to Finish


### Step 1: Install Node.js and npm
 You can download it from [Node.js](https://nodejs.org/).
- Verify the installation:
  ```bash
  node -v
  npm -v
  ```

### Step 2: Set Up the Project
1. **Clone the Repository**:
   ```bash
   git clone <repository-url>
   cd component-library
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

### Step 3: Install Required Packages
- Install the following packages if they are not already included in the `package.json`:
  - React and React DOM:
    ```bash
    npm install react react-dom
    ```
  - TypeScript:
    ```bash
    npm install typescript @types/react @types/react-dom
    ```
  - Storybook:
    ```bash
    npx storybook@latest init
    ```
  - Styled Components:
    ```bash
    npm install styled-components @types/styled-components
    ```
  - Testing Library:
    ```bash
    npm install @testing-library/react @testing-library/jest-dom
    ```

### Step 4: Run Storybook
1. **Start Storybook**:
   ```bash
   npm run storybook
   ```
2. **Access Storybook**:
   Open your browser and navigate to [http://localhost:6006](http://localhost:6006).

### Step 5: Run the Application Locally
1. **Start the Development Server**:
   ```bash
   npm start
   ```
2. **Access the Application**:
   Open your browser and navigate to [http://localhost:3000](http://localhost:3000).

### Step 6: Build the Application
1. **Create a Production Build**:
   ```bash
   npm run build
   ```
2. The build files will be available in the `build/` directory.

### Step 7: Run the Application with Docker
1. **Install Docker**:
   - Download and install Docker from [Docker](https://www.docker.com/).
   - Verify the installation:
     ```bash
     docker --version
     ```

2. **Build the Docker Image**:
   ```bash
   docker build -t makurumidze_kudakwashe_coding_assignment12 .
   ```

3. **Run the Docker Container**:
   ```bash
   docker run -p 8083:80 makurumidze_kudakwashe_coding_assignment12
   ```

4. **Access the Application**:
   Open your browser and navigate to [http://127.0.0.1:8083](http://127.0.0.1:8083).

### Step 8: Initialize Git Repository and Push to GitHub

1. **Initialize Git Repository**:
   ```bash
   git init
   ```

2. **Add README File**:
   ```bash
   git add README.md
   ```

3. **Commit Changes**:
   ```bash
   git commit -m "first commit"
   ```

4. **Set Main Branch**:
   ```bash
   git branch -M main
   ```

5. **Add Remote Repository**:
   ```bash
   git remote add origin https://github.com/Kudada1/Storybook.git
   ```

6. **Push to GitHub**:
   ```bash
   git push -u origin main
   ```

## Project Structure

- `src/components`: Contains all the reusable components.
- `Dockerfile`: Used to create a Docker image for the production build.
- `README.md`: Instructions for setting up and running the project.
- `public/`: Contains static assets and the base HTML file.
- `src/`: Contains the main application code.

## Components

The library includes the following components:
- Button
- Label
- Text
- Table
- Table Header
- Table Row
- Table Cell
- Table Footer
- Dropdown
- Radio Button
- Img
- Hero Image
- Card

Each component is fully documented and tested to ensure reliability and ease of use.
