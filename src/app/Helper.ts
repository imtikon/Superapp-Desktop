import * as os from "os";

export function getOSName() {
  return os.type();
}

export function getMacAddress() {
  const list = [];
  const interfaces = os.networkInterfaces();
  for (let iface in interfaces) {
    for (let i in interfaces[iface]) {
      const f = interfaces[iface][i];
      if (f.family === "IPv4" && f.mac !== '00:00:00:00:00:00') {
        list.push(f.mac);
      }
    }
  }
  return list;
}
