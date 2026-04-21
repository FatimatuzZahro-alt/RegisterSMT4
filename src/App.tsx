import LoginForm from "./pages/LoginForm";
import RegisterForm from "./pages/RegisterForm";

function App() {
  return ( 
    <div className="flex flex-col gap-6">
      <LoginForm />

      <RegisterForm />
    </div>
  );
}

export default App;
