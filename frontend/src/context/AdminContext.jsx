const getAllDoctors = async () => {
  try {
    const { data } = await axios.post(backendUrl + '/api/admin/all-doctors', {}, { 
      headers: { atoken: aToken } // Note: lowercase 'atoken'
    })
    
    if (data.success) {
      setDoctors(data.doctors)
    } else {
      toast.error(data.message)
    }
  } catch (error) {
    toast.error(error.message)
  }
}
