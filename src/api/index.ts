import axios from "axios";

export const fetchJobs = async () => {
   const response = await axios.get(
      "https://api.eazymock.net/mock/5870c584-7832-449c-80d2-0b0b4df85393/197/jobs",
   );
   return response
};
