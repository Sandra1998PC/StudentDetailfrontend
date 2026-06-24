import axios from "axios";

const axiosConfig = async (httpMethod, url,data) => {
    return await axios({method :httpMethod,url,data}).then(res => {
        return res
    }).catch(err => {
        return err
    })
}

export default axiosConfig