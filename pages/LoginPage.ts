import { Page } from "@playwright/test";
import { CommonPage } from "./CommonPage";

export class LoginPage extends CommonPage {
  private readonly txtAccountLogin = this.page.locator("#taiKhoan");
  private readonly txtPasswordLogin = this.page.locator("#matKhau");
  private readonly btnLogin = this.page.locator("//button[.='Đăng nhập']");

  constructor(page: Page) {
    super(page);
  }

  async enterAccount(account: string) {
    await this.input(this.txtAccountLogin, account);
  }
  async enterPasswordLogin(password: string) {
    await this.input(this.txtPasswordLogin, password);
  }
  async clickLoginButton() {
    await this.click(this.btnLogin);
  }

  async login(account: string, password: string) {
    await this.enterAccount(account);
    await this.enterPasswordLogin(password);
    await this.clickLoginButton();
  }
}
