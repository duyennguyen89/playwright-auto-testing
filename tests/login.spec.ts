import { expect, test } from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import { LoginPage } from "../pages/LoginPage";
import { CommonDialog } from "../pages/dialog/CommonDialog";

test("Verify Valid Login Successfully", async ({ page }) => {
  const homePage = new HomePage(page);
  const loginPage = new LoginPage(page);
  const commonDlog = new CommonDialog(page);

  //Step 1: Go to https://demo1.cybersoft.edu.vn/
  await page.goto("https://demo1.cybersoft.edu.vn/");
  //await page.getByRole("link", { name: "Đăng Nhập" }).click();

  //Step 2: Click 'Đăng Nhap' link on the top right
  //let lnkLogin = page.locator("//a[h3[text()='Đăng Nhập']]"); //cách 1 locator: bắt bằng xpath
  //let lnkLogin = page.getByRole("link", { name: "Đăng Nhập" }); //cách 2
  //await lnkLogin.click();
  await homePage.getTopBarNavigation().navigateLoginPage();

  //Step 3: Enter account
  //let txtAccount = page.locator("#taiKhoan"); //cách 1 locator: bắt id
  //let txtAccount = page.getByRole("textbox", { name: "Tài Khoản" });
  //await txtAccount.fill("85b91d34-29a4-4905-9e5b-9bed31372d6c");

  //Step 4: Enter password
  //let txtPassword = page.locator("#matKhau"); //cách 1 locator: bắt id
  //let txtPassword = page.getByRole("textbox", { name: "Mật Khẩu" });
  //await txtPassword.fill("Test123456@");

  //Step 5: Click 'Dang Nhap' button
  //let btnLogin = page.getByRole("button", { name: "Đăng nhập" });
  //let btnLogin = page.locator("//button[span[text()='Đăng nhập']]"); // cách 1 locator: bắt bằng xpath
  //await btnLogin.click();
  await loginPage.login("85b91d34-29a4-4905-9e5b-9bed31372d6c", "Test123456@");

  //Step 6: Verify user login successfully
  //VP1: Check 'Dang Nhap Thanh Cong' message display
  //let lblLoginMsgSuccess = page.getByRole('heading', { name: 'Đăng nhập thành công' });
  //await expect(lblLoginMsgSuccess).toBeVisible();
  let loginMsg = await commonDlog.getMessageText();
  expect(loginMsg).toBe("Đăng nhập thành công");

  //VP2: Check 'Dang xuat' link display
  //let lnkLogout = page.getByRole("link", { name: "Đăng xuất" });
  //await expect(lnkLogout).toBeVisible();
  let isDisplay = await homePage.getTopBarNavigation().isLogoutLinkVisible();
  expect(isDisplay).toBeTruthy();

  //VP3: Check user profile display on the top right
  //let lblProfileName = page.getByRole("link", { name: "Avatar John Johnson" });
  //await expect(lblProfileName).toBeVisible();
  let name = await homePage.getTopBarNavigation().getProfileName();
  expect(name).toBe("John Johnson");
});
