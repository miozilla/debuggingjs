exports.validateTemperature = async (req, res) => {
  try {
    // Refactoring:
    // Extract temp from req.body using destructuring
    // to improve readability and avoid repeated access.
    const { temp } = req.body;

    // Original validation logic preserved.
    // Note: This still treats 0, null, undefined, and other
    // falsy values as "Temperature is undefined".
    if (!temp) {
      throw "Temperature is undefined \n";
    }

    // Refactoring:
    // Replace if/else with a ternary operator and store
    // the result in a variable to eliminate duplicate
    // res.status(200).send(...) calls.
    const message =
      temp < 100
        ? "Temperature OK \n"
        : "Too hot \n";

    // Single response statement improves maintainability.
    res.status(200).send(message);

  } catch (error) {
    // Original error handling preserved.
    console.log("got error: ", error);
    res.status(500).send(error);
  }
};