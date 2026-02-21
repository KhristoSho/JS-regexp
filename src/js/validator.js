export class Validator {
  validateUsername(userName) {
    return /^[a-zA-Z0-9_-]*$/.test(userName);
  }

  validateTelnumber(telNumber) {
    const exec = /^[+]?(\d{1,2})[\s|\D]*(\d{3})[\s|\D]*(\d{3})[\s|\D]*(\d{2})[\s|\D]*(\d{2})/.exec(telNumber);
    if (exec === null){
      throw new Error("Invalid number");
    }
    return '+' + exec[1] + exec[2] + exec[3] + exec[4] + exec[5];
  }
}
