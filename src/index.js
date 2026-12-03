exports.validateTemperature = async (req, res) => {
  try {
    // throws an exception when temp is undefined
    if (!req.body.temp) {
      throw "Temperature is undefined \n";
    }
    if (req.body.temp < 100) {
      res.status(200).send("Temperature OK \n");
    } else {
      res.status(200).send("Too hot \n");
    }
  } catch (error) {
    //return an error
    console.log("got error: ", error);
    res.status(500).send(error);
  }
};
