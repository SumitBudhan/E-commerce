import { BiCartDownload } from "react-icons/bi";
import { CiUser, CiLock, CiChat1 } from "react-icons/ci";
import { MdAlternateEmail } from "react-icons/md";
import { withFormik, type FormikProps } from "formik";
import * as Yup from "yup";
import { Link } from "react-router-dom";
import { Button } from "../Components/Button";
import Input from "../Components/NormalInput";
import { handleSignup } from "../Api";
import Alert from "../Components/Alert";
import { withAlert, withUser } from "../Components/HOC/WithProvider";
import type { signUpValueType, formType } from "../Types/Auth";


function handleSubmit(values: signUpValueType, bag: any) {
  handleSignup(values)
    .then((res) => {
      const { user, token } = res;
      localStorage.setItem("token", token);
      bag.props.setUser(user);
      bag.props.setAlert({ message: " User created", type: "Success! " });
      window.location.href = "/products";
    })
    .catch(() => {
      bag.props.setAlert({ message: " User already exists", type: "Error! " });
    });
}

const signupSchema = Yup.object().shape({
  firstName: Yup.string()
    .min(3, "Too Short")
    .max(50, "Too Long")
    .required("Required Field"),
  userName: Yup.string()
    .min(3, "Too Short")
    .max(50, "Too Long")
    .required("Required Field"),
  passWord: Yup.string()
    .min(3, "Too Short")
    .max(50, "Too Long")
    .required("Required Field"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("passWord")], "Passwords must match")
    .required("Required Field"),
  email: Yup.string().email("Invalid email").required("Required"),
});

const initialValues: signUpValueType = {
  firstName: "",
  userName: "",
  passWord: "",
  confirmPassword: "",
  email: "",
};

const myHOC = withFormik<formType, signUpValueType>({
  mapPropsToValues: () => initialValues,
  validationSchema: signupSchema,
  handleSubmit: handleSubmit,
});

function SignUp({
  handleSubmit,
  values,
  errors,
  touched,
  handleChange,
  handleBlur,
}: FormikProps<signUpValueType> & formType) {
  return (
    <>
      <div className="h-auto  w-full bg-gray-100 flex items-center justify-center py-10 grow  flex-col gap-2">
        <Alert />
        <form
          onSubmit={handleSubmit}
          className="min-h-[80vh] max-h-[80vh]  min-w-[80vw] bg-[blue] bg-cover flex flex-col items-center py-4 gap-2 rounded-3xl justify-around"
        >
          <BiCartDownload className="text-white text-9xl " />
          <div className="h-[30%] flex flex-col justify-center gap-3 ">
            <Input
              type="text"
              name="firstName"
              placeholder="first name"
              id="fname"
              label="first name"
              onChange={handleChange}
              onBlur={handleBlur}
              errors={errors.firstName}
              touched={touched.firstName}
              value={values.firstName}
              Icon={CiChat1}
            />

            <Input
              type="email"
              name="email"
              placeholder="email"
              label="email"
              id="email"
              onChange={handleChange}
              onBlur={handleBlur}
              errors={errors.email}
              touched={touched.email}
              value={values.email}
              Icon={MdAlternateEmail}
            />
            <Input
              type="text"
              name="userName"
              placeholder="username"
              label="username"
              id="usrnme"
              onChange={handleChange}
              onBlur={handleBlur}
              errors={errors.userName}
              touched={touched.userName}
              value={values.userName}
              Icon={CiUser}
            />

            <Input
              type="password"
              name="passWord"
              placeholder="password"
              id="pswrd"
              label="password"
              onChange={handleChange}
              onBlur={handleBlur}
              errors={errors.passWord}
              touched={touched.passWord}
              value={values.passWord}
              Icon={CiLock}
            />
            <Input
              type="password"
              name="confirmPassword"
              placeholder="confirm password"
              id="cpass"
              label="Confirm Password"
              onChange={handleChange}
              onBlur={handleBlur}
              errors={errors.confirmPassword}
              touched={touched.confirmPassword}
              value={values.confirmPassword}
              Icon={CiLock}
            />
          </div>
          <div className="h-[25%] flex flex-col justify-between">
            <Button className="text-[blue] font-semibold mt-5" type="submit">
              Signup
            </Button>
            <p className="text-[#e7e0e0] text-[0.9rem] self-start mt-5 ">
              Already have an account?
              <Link to="/login" className="text-gray-300 hover:underline">
                Log In
              </Link>
            </p>
          </div>
        </form>
      </div>
    </>
  );
}

const SignUpPage = myHOC(SignUp);

export default withAlert(withUser(SignUpPage));
