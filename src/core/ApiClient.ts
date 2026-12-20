import axios from "axios";

export const apiClient = axios.create({
    baseURL: 'https://ecommerce.routemisr.com/api/v1/',
    headers: {
        "Content-Type": "application/json",
    }
});

apiClient.interceptors.request.use((config) => {
    console.log(`Request: ${config.method} ${config.url}`);
    console.log(`Header ${config.headers}`)
    console.log(`Body ${config.data}`)
    return config;
})
apiClient.interceptors.response.use((resposne) => {
    console.log(`Response [${resposne.status}]: ${resposne.config.url}`);
    console.log(`Body ${JSON.stringify(resposne.data)}`);
    return resposne;
})

//
// {
//     "message": "success",
//     "user": {
//     "name": "Ahmed Nabil",
//         "email": "ahmedc19@gmail.com",
//         "role": "user"
// },
//     "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZhOTA3NDRiZmMzM2Q4MDAxMjQ5ZDQ5MyIsIm5hbWUiOiJBaG1lZCBOYWJpbCIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzk3MTkyMjEwLCJleHAiOjE4MDQ5NjgyMTB9.VPQ2RANqIAClGEadO48G685Ie0hIOjAH0-DWrmqtjE4",
//     "refresh_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZhOTA3NDRiZmMzM2Q4MDAxMjQ5ZDQ5MyIsIm5hbWUiOiJBaG1lZCBOYWJpbCIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzk3MTkyMjEwLCJleHAiOjE4MDQ5NjgyMTB9.VPQ2RANqIAClGEadO48G685Ie0hIOjAH0-DWrmqtjE4"
// }
