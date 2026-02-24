import axios from "axios";

export const fetchEmployees = async () => {
  try {
    const response = await axios.post(
      "https://backend.jotish.in/backend_dev/gettabledata.php",
      {
        username: "test",
        password: "123456",
      }
    );

    console.log("Full API Response:", response.data);

    const rawData = response.data?.TABLE_DATA?.data;

    if (!rawData) return [];
    const formattedData = rawData.map((item, index) => ({
      id: index,
      name: item[0],
      position: item[1],
      city: item[2],
      officeCode: item[3],
      joiningDate: item[4],
      salary: item[5],
    }));

    return formattedData;

  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
};