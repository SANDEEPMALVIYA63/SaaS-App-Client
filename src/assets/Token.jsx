import { useAuth } from "@clerk/clerk-react";

function Token() {
  const { getToken } = useAuth();

  const callApi = async () => {
    const token = await getToken({ template: "default" }); // 👈 yaha se token milega
    console.log("Access Token:", token);

    // Example API call
//     const res = await fetch("http://localhost:8000/api/v1/protected", {
//       headers: {
//         Authorization: `Bearer ${token}`,
//       },
//     });
//     const data = await res.json();
//     console.log(data);
//  
 };

  return <button onClick={callApi}>Call API</button>;
}

export default Token