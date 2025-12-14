import { toast } from "react-toastify";
import { axiosInstance } from "../utils/axiosInstance";


export const handlUser = () => (action) => {
    try {
        action({ type: "SET_USER" });
    } catch (error) {
        console.log(error);
    } finally {
        action({ type: "RESET_USER_LOADER" });
    }
};

export const handlProduct = () => (action) => {
    try {
        action({ type: "SET_PRODUCT", productName: "ONION", price: 40, description: "test description " });
    } catch (error) {
        action({ type: "CLEAR_PRODUCT" });
        console.log(error);
    } finally {
        action({ type: "RESET_PRODUCT_LOADER" });
    }
};

//redux thunk but inbuld 
export const handleGetOrder = () => (action) => {

    try {

        action({ type: "GET_ORDER" })

    } catch (error) {
        console.log(error)
    } finally {
        action({ type: "RESET_ORDER_LOADER" })
    }


}



/*export const loginHandler = (formBody) => async (action) => {

    try {
        action({ type: "INIT_LOADER" })

        const res = await axiosInstance.post("/user/login", formBody)
        if (res.status === 200) {
            toast.success(res.data.message)
            action({ type: "SET_USER", username: formBody.username, email: formBody.email })
            action({ type: "RESET_LOADER" })
            return true;
        }
    } catch (error) {


        action({ type: "REQUEST_FAILURE" })
        console.error(error)
        if (error.status) {
            toast.error(error.response.data.message)
            return false;
        }

    }

}*/


export const loginHandler = (formBody) => async (dispatch) => {
    try {
        dispatch({ type: "INIT_LOADER" });

        const res = await axiosInstance.post("/user/login", formBody);

        if (res.status === 200) {
            toast.success(res.data.message);

            dispatch({
                type: "SET_USER",
                email: formBody.email,
                username: "shahid",
                
            });

            dispatch({ type: "RESET_LOADER" });

            return true;   
        }

    } catch (error) {

        dispatch({ type: "REQUEST_FAILURE" });

        console.error(error);

        if (error.response) {
            toast.error(error.response.data.message);
        } else {
            toast.error("Something went wrong");
        }

        return false; 
    }
}





//thunk function created by me

export const registerHandler = (formBody) => async (action) => {

    try {
        action({ type: "INIT_LOADER" })

        const res = await axiosInstance.post("/user/register", formBody)
        if (res.status === 200) {
            toast.success(res.data.message)
            action({ type: "SET_USER", username: formBody.username, email: formBody.email })
            action({ type: "RESET_LOADER" })
        }
    } catch (error) {


        action({ type: "REQUEST_FAILURE" })
        console.error(error)
        if (error.status) {
            toast.error(error.response.data.message)
        }

    }
}






//export const verifyUs = (token , dispatch) => async {
//}




export const verifyUser = async (token, dispatch) => {
  try {
  
    dispatch({ type: "INIT_LOADER" });

    const res = await axiosInstance.get("/user/verify", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    
    if (res.status === 200 && res.data) {
      

      return true; 
    }

    return false;
  } catch (error) {
    console.log("Verify user error:", error);
    localStorage.removeItem("Authorization_Token_React");
   

    return false;
  }
};






//create product thunk action


export const Create = (formBody) => async (dispatch) => {
  try {
    const res = await axiosInstance.post("/Product/Create", formBody, {
      headers: {
        "Content-Type": "multipart/form-data", // important for IFormFile
      },
    });

    if (res.status === 200) {
      toast.success(res.data.message);
      return true;
    }
  } catch (error) {
    const msg =
      error?.response?.data?.message ||
      error?.message ||
      "Something went wrong";

    toast.error(msg);
    return false;
  }
};