import {Component, OnInit} from '@angular/core';
import {DeviceService} from "../../auth/shared/device.service";
import {getMacAddress} from "../../Helper";
import generateUUID from "smc-uuid-generator";
import {AuthService} from "../../auth/shared/auth.service";
import {ApplicationService} from "../../auth/shared/application.service";
import {CategoryService} from "../../auth/shared/category.service";

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  constructor(
    private deviceService: DeviceService,
    private authService: AuthService,
    private categoryService: CategoryService,
    private applicationService: ApplicationService) {

  }

  ngOnInit(): void {
  }

  getUniqueId() {
    let DEVICE_UNIQUE_KEY = 'unique_device_key';
    let deviceKey = localStorage.getItem(DEVICE_UNIQUE_KEY);
    if (deviceKey == null) {
      deviceKey = generateUUID();
      localStorage.setItem(DEVICE_UNIQUE_KEY, deviceKey);
    }
    return deviceKey;
  }


  getList() {
    console.log(getMacAddress());
    console.log('Device Key: ' + this.getUniqueId());
    this.deviceService.deviceList().subscribe(value => {
      console.log(value.body);
    })
  }

  editDevice() {
    const newUUID = generateUUID();
    let id = randomInteger(2, 500);
    const device = {
      "deviceId": 93,
      "deviceName": "web-macOS" + id
    }
    this.deviceService.editDevice(device).subscribe(value => {
      console.log(value);
    });
  }

  addDevice() {
    let uuid = randomInteger(2, 500) + '';
    let deviceType = 'web'; // [Android,iOS,web]
    let deviceName = "Android " + uuid;
    const device = {
      "deviceName": deviceName,
      "deviceType": deviceType,
      "udid": uuid,
    }
    this.deviceService.addDevice(device).subscribe(value => {
      console.log(value.body);
    });
  }

  verifyDevice() {
    this.deviceService.verifyDevice().subscribe(value => {
      console.log(value.body);
    })
  }

  deleteDevice() {
    const deviceID = {
      "deviceId": 109
    };
    this.deviceService.deleteDevice(deviceID).subscribe(value => {
      console.log(value.body);
    })
  }

  userDetails() {
    this.authService.userDetails().subscribe(value => {
      console.log(value.body);
    })
  }

  userList() {
    this.authService.userList().subscribe(value => {
      console.log(value.body);
    })
  }

  fileToUpload: File = null;

  updateProfilePhoto() {
    this.authService.updateProfilePhoto(92, this.fileToUpload).subscribe(value => {
      console.log(value.body);
    })
  }

  handleFileInput(files: FileList) {
    this.fileToUpload = files.item(0);
  }

  userEdit() {
    const data = {
      "address": "MDPUR",
      "city": "DHK",
      "country": "BD",
      "firstName": "Md Mostasim",
      "lastName": "Billah",
      "phoneNumber": "01759783538",
      "state": "DHK",
      "zipCode": "1207"
    }
    this.authService.userEdit(data).subscribe(value => {
      console.log(value);
    })
  }

  applicationList() {
    this.applicationService.applicationList().subscribe(value => {
      console.log(value.body);
    })
  }

  assignUser() {
    let application = {
      "applicationId": 12,
      "userId": 92
    };
    this.applicationService.assignApplicationToUser(application).subscribe(value => {
      console.log(value.body)
    })
  }

  unAssignUser() {
    let application = {
      "applicationId": 12,
      "userId": 92
    };
    this.applicationService.unAssignApplicationFromUser(application).subscribe(value => {
      console.log(value.body)
    })
  }

  logout() {
    this.authService.logout();
  }

  categoryList() {
    this.categoryService.categoryList().subscribe(value => {
      console.log(value.body);
    })
  }
}

function randomInteger(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
