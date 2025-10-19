import FormComponent from "./components/FormView"
import UserView from "./components/UserView"

const App= () => {
  return (
    <div className="flex justify-center">
      <FormComponent/>
      <UserView/>
    </div>
  )
}

export default App