import { CiLock } from "react-icons/ci";
import { BiCartDownload } from "react-icons/bi";
import { withFormik, type FormikProps } from "formik";
import * as Yup from "yup";
import { Link } from "react-router-dom";
import Input from "../Components/NormalInput";
import { handleLogin } from "../Api";
import { MdAlternateEmail } from "react-icons/md";
import Alert from "../Components/Alert";
import { type UserContextType } from "../Contexts/UserContext";
import { withAlert, withUser } from "../Components/HOC/WithProvider";
import { Button } from "../Components/Button";
import type { formType, loginValuesType } from "../Types/Auth";


type loggedInUserType = {
  user: UserContextType["user"];
  handleLogOut: () => void;
};

const initialValues: loginValuesType = {
  email: "",
  password: "",
};

function handleSubmit(values: loginValuesType, bag: any) {
  handleLogin(values).then((res) => {
    const { user, token } = res;
    localStorage.setItem("token", token);
    bag.props.setUser(user);
    bag.props.setAlert({ message: " User logged in", type: "Success! " });
  }).catch(()=>bag.props.setAlert({ message: " Invalid Credentials", type: "Error! " }));
}

const loginSchema = Yup.object().shape({
  email: Yup.string().email("Invalid email").required("Required"),
  password: Yup.string().min(3).max(50).required(),
});

const myHOC = withFormik<formType & loggedInUserType, loginValuesType>({
  mapPropsToValues: () => initialValues,
  validationSchema: loginSchema,
  handleSubmit: handleSubmit,
});

export function Loginform({
  handleSubmit,
  values,
  errors,
  touched,
  handleChange,
  handleBlur,
  user,
  handleLogOut,
}: FormikProps<loginValuesType> & loggedInUserType) {

  return (
    <>
      <div className="h-auto  w-full bg-gray-100 flex items-center justify-center py-10 grow flex-col gap-2">
        <Alert></Alert>
        {user ? (
          <UserLoggedIn user={user} handleLogOut={handleLogOut} />
        ) : (
          <form
            onSubmit={handleSubmit}
            className="min-h-[80vh] max-h-[80vh]  min-w-[80vw] bg-[blue] bg-cover flex flex-col items-center py-4 gap-2 rounded-3xl justify-around"
          >
            <BiCartDownload className="text-white text-9xl " />
            <div className="h-[30%] flex flex-col justify-center gap-3 ">
              <Input
                id="email"
                type="email"
                name="email"
                label="email"
                placeholder="email"
                onChange={handleChange}
                onBlur={handleBlur}
                errors={errors.email}
                touched={touched.email}
                value={values.email}
                Icon={MdAlternateEmail}
                required
              />

              <Input
                id="pswrd"
                type="password"
                name="password"
                label="password"
                onChange={handleChange}
                onBlur={handleBlur}
                errors={errors.password}
                touched={touched.password}
                value={values.password}
                required
                placeholder="password"
                Icon={CiLock}
              />
            </div>
            <div className="h-[25%] flex flex-col justify-between">
              <Button className="text-[blue] font-semibold mt-5" type="submit">
                Login
              </Button>

              <Link
                to="/forgot"
                className="text-gray-300 hover:underline text-[0.9rem] self-end mt-1 cursor-pointer"
              >
                Forgot Password?
              </Link>
              <p className="text-[#e7e0e0] text-[0.9rem] self-start mt-5 ">
                Dont have an account?
                <Link to="/signup" className="text-gray-300 hover:underline">
                  Sign Up
                </Link>
              </p>
            </div>
          </form>
        )}
      </div>
    </>
  );
}

function UserLoggedIn({ user, handleLogOut }: loggedInUserType) {
  return (
    <>
      <div className="min-h-[80vh] max-h-[80vh]  min-w-[80vw] bg-[blue] bg-cover flex flex-col items-center py-4 gap-10 rounded-3xl justify-center">
        <div className="flex gap-2 flex-col items-center justify-center">
          <h1 className="text-white text-md">User Logged In:</h1>
          <h1 className="text-white text-4xl">{user?.firstName}</h1>
        </div>
        <Button onClick={handleLogOut}>Log Out</Button>
      </div>
    </>
  );
}

const Login = myHOC(Loginform);

export default withAlert(withUser(Login));
