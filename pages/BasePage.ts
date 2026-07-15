import { Page, Locator } from '@playwright/test';
import { Logger } from '../utils/Logger';

export class BasePage {
   protected readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }   

//============== This Method use for Navigate to URL ==============//
async goto(url: string): Promise<void> {
    try {
        Logger.info(`Navigating to '${url}'`);

        await this.page.goto(url, {
            waitUntil: 'domcontentloaded',
        });

        Logger.success(`Successfully navigated to '${url}'`);
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        Logger.error(`Failed to navigate to '${url}'. ${message}`);
        throw error;
    }
}

//============== This Method use for Click ==============//
async click(locator: Locator, elementName: string): Promise<void> {
    try {
        Logger.info(`Clicking on '${elementName}'`);

        await locator.click();

        Logger.success(`Successfully clicked on '${elementName}'`);
    } catch (error) {
         const message = error instanceof Error ? error.message : String(error);
         Logger.error(`Failed to click on '${elementName}'. ${message}`);
         throw error;
        
    }
}

//============== This Method use for Double Click ==============//
async doubleClick(locator: Locator, elementName: string): Promise<void> {
    try {
        Logger.info(`Double clicking on '${elementName}'`);

        await locator.dblclick();

        Logger.success(`Successfully double clicked on '${elementName}'`);
    } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    Logger.error(`Failed to double click on '${elementName}'. ${message}`);
    throw error;
    }
}

//============== This Method use for Right Click ==============//
async rightClick(locator: Locator, elementName: string): Promise<void> {
    try {
        Logger.info(`Right clicking on '${elementName}'`);

        await locator.click({ button: 'right' });

        Logger.success(`Successfully right clicked on '${elementName}'`);
    } catch (error) {
         const message = error instanceof Error ? error.message : String(error);
         Logger.error(`Failed to right click on '${elementName}'. ${message}`);
          throw error;
    }
}

//============== This Method use for Hover ==============//
async hover(locator: Locator, elementName: string): Promise<void> {
    try {
        Logger.info(`Hovering over '${elementName}'`);

        await locator.hover();

        Logger.success(`Successfully hovered over '${elementName}'`);
    } catch (error) {
       const message = error instanceof Error ? error.message : String(error);
       Logger.error(`Failed to hover on '${elementName}'. ${message}`);
       throw error;
    }
}

//============== This Method use for Fill Text ==============//
async fill(locator: Locator, text: string, elementName: string): Promise<void> {
    try {
        Logger.info(`Entering text into '${elementName}'`);

        await locator.fill(text);

        Logger.success(`Successfully entered text into '${elementName}'`);
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        Logger.error(`Failed to enter text into '${elementName}'. ${message}`);
        throw error;
    }
}

//============== This Method use for Clear Text ==============//
async clear(locator: Locator, elementName: string): Promise<void> {
    try {
        Logger.info(`Clearing text from '${elementName}'`);

        await locator.fill('');

        Logger.success(`Successfully cleared '${elementName}'`);
    } catch (error) {
         const message = error instanceof Error ? error.message : String(error);
         Logger.error(`Failed to clear '${elementName}'. ${message}`);
         throw error;
    }
}

//============== This Method use for Press Key ==============//
async pressKey(locator: Locator, key: string, elementName: string): Promise<void> {
    try {
        Logger.info(`Pressing '${key}' on '${elementName}'`);

        await locator.press(key);

        Logger.success(`Successfully pressed '${key}' on '${elementName}'`);
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        Logger.error(`Failed to press '${key}' on '${elementName}'. ${message}`);
        throw error;
    }
}

//============== This Method use for Check Checkbox ==============//
async check(locator: Locator, elementName: string): Promise<void> {
    try {
        Logger.info(`Checking '${elementName}'`);

        await locator.check();

        Logger.success(`Successfully checked '${elementName}'`);
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        Logger.error(`Failed to check '${elementName}'. ${message}`);
        throw error;
    }
}

//============== This Method use for Uncheck Checkbox ==============//
async uncheck(locator: Locator, elementName: string): Promise<void> {
    try {
        Logger.info(`Unchecking '${elementName}'`);

        await locator.uncheck();

        Logger.success(`Successfully unchecked '${elementName}'`);
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        Logger.error(`Failed to uncheck '${elementName}'. ${message}`);
        throw error;
    }
}

//============== This Method use for Get Text ==============//
async getText(locator: Locator, elementName: string): Promise<string> {
    try {
        Logger.info(`Getting text from '${elementName}'`);

        const text = await locator.textContent();

        Logger.success(`Successfully retrieved text from '${elementName}'`);

        return text?.trim() ?? '';
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        Logger.error(`Failed to get text from '${elementName}'. ${message}`);
        throw error;
    }
}

//============== This Method use for Get Attribute ==============//
async getAttribute(locator: Locator, attributeName: string,elementName: string): Promise<string | null> {
    try {
        Logger.info(`Getting attribute '${attributeName}' from '${elementName}'`);

        const attribute = await locator.getAttribute(attributeName);

        Logger.success(`Successfully retrieved attribute '${attributeName}' from '${elementName}'`);

        return attribute;
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        Logger.error(`Failed to get attribute '${attributeName}' from '${elementName}'. ${message}`);
        throw error;
    }
}

//============== This Method use for Get Value ==============//
async getValue(locator: Locator, elementName: string): Promise<string> {
    try {
        Logger.info(`Getting value from '${elementName}'`);

        const value = await locator.inputValue();

        Logger.success(`Successfully retrieved value from '${elementName}'`);

        return value;
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        Logger.error(`Failed to get value from '${elementName}'. ${message}`);
        throw error;
    }
}

//============== This Method use for Get All Texts ==============//
async getAllTexts(locator: Locator, elementName: string): Promise<string[]> {
    try {
        Logger.info(`Getting all texts from '${elementName}'`);

        const texts = await locator.allTextContents();

        Logger.success(`Successfully retrieved all texts from '${elementName}'`);

        return texts.map(text => text.trim());
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        Logger.error(`Failed to get all texts from '${elementName}'. ${message}`);
        throw error;
    }
}

//============== This Method use for Check Element Visibility ==============//
async isVisible(locator: Locator, elementName: string): Promise<boolean> {
    try {
        Logger.info(`Checking visibility of '${elementName}'`);

        const visible = await locator.isVisible();

        Logger.success(`Successfully checked visibility of '${elementName}'`);

        return visible;
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        Logger.error(`Failed to check visibility of '${elementName}'. ${message}`);
        throw error;
    }
}

//============== This Method use for Check Element Hidden ==============//
async isHidden(locator: Locator, elementName: string): Promise<boolean> {
    try {
        Logger.info(`Checking if '${elementName}' is hidden`);

        const hidden = await locator.isHidden();

        Logger.success(`Successfully checked hidden state of '${elementName}'`);

        return hidden;
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        Logger.error(`Failed to check hidden state of '${elementName}'. ${message}`);
        throw error;
    }
}

//============== This Method use for Check Element Enabled ==============//
async isEnabled(locator: Locator, elementName: string): Promise<boolean> {
    try {
        Logger.info(`Checking if '${elementName}' is enabled`);

        const enabled = await locator.isEnabled();

        Logger.success(`Successfully checked enabled state of '${elementName}'`);

        return enabled;
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        Logger.error(`Failed to check enabled state of '${elementName}'. ${message}`);
        throw error;
    }
}

//============== This Method use for Check Element Disabled ==============//
async isDisabled(locator: Locator, elementName: string): Promise<boolean> {
    try {
        Logger.info(`Checking if '${elementName}' is disabled`);

        const disabled = await locator.isDisabled();

        Logger.success(`Successfully checked disabled state of '${elementName}'`);

        return disabled;
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        Logger.error(`Failed to check disabled state of '${elementName}'. ${message}`);
        throw error;
    }
}

//============== This Method use for Check Checkbox State ==============//
async isChecked(locator: Locator, elementName: string): Promise<boolean> {
    try {
        Logger.info(`Checking if '${elementName}' is checked`);

        const checked = await locator.isChecked();

        Logger.success(`Successfully checked checkbox state of '${elementName}'`);

        return checked;
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        Logger.error(`Failed to check checkbox state of '${elementName}'. ${message}`);
        throw error;
    }
}

//============== This Method use for Select Dropdown by Visible Text ==============//
async selectByText(locator: Locator, text: string, elementName: string): Promise<void> {
    try {
        Logger.info(`Selecting '${text}' from '${elementName}'`);

        await locator.selectOption({ label: text });

        Logger.success(`Successfully selected '${text}' from '${elementName}'`);
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        Logger.error(`Failed to select '${text}' from '${elementName}'. ${message}`);
        throw error;
    }
}

//============== This Method use for Select Dropdown by Value ==============//
async selectByValue(locator: Locator, value: string, elementName: string): Promise<void> {
    try {
        Logger.info(`Selecting value '${value}' from '${elementName}'`);

        await locator.selectOption({ value });

        Logger.success(`Successfully selected value '${value}' from '${elementName}'`);
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        Logger.error(`Failed to select value '${value}' from '${elementName}'. ${message}`);
        throw error;
    }
}

//============== This Method use for Select Dropdown by Index ==============//
async selectByIndex(locator: Locator, index: number, elementName: string): Promise<void> {
    try {
        Logger.info(`Selecting index '${index}' from '${elementName}'`);

        await locator.selectOption({ index });

        Logger.success(`Successfully selected index '${index}' from '${elementName}'`);
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        Logger.error(`Failed to select index '${index}' from '${elementName}'. ${message}`);
        throw error;
    }
}

//============== This Method use for Scroll Into View ==============//
async scrollIntoView(locator: Locator, elementName: string): Promise<void> {
    try {
        Logger.info(`Scrolling to '${elementName}'`);

        await locator.scrollIntoViewIfNeeded();

        Logger.success(`Successfully scrolled to '${elementName}'`);
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        Logger.error(`Failed to scroll to '${elementName}'. ${message}`);
        throw error;
    }
}

//============== This Method use for Scroll to Top ==============//
async scrollToTop(): Promise<void> {
    try {
        Logger.info(`Scrolling to top of the page`);

        await this.page.evaluate(() => window.scrollTo(0, 0));

        Logger.success(`Successfully scrolled to top of the page`);
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        Logger.error(`Failed to scroll to top of the page. ${message}`);
        throw error;
    }
}

//============== This Method use for Scroll to Bottom ==============//
async scrollToBottom(): Promise<void> {
    try {
        Logger.info(`Scrolling to bottom of the page`);

        await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));

        Logger.success(`Successfully scrolled to bottom of the page`);
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        Logger.error(`Failed to scroll to bottom of the page. ${message}`);
        throw error;
    }
}

//============== This Method use for Wait Until Element is Visible ==============//
async waitForVisible(locator: Locator, elementName: string): Promise<void> {
    try {
        Logger.info(`Waiting for '${elementName}' to be visible`);

        await locator.waitFor({ state: 'visible' });

        Logger.success(`'${elementName}' is now visible`);
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        Logger.error(`Failed while waiting for '${elementName}' to be visible. ${message}`);
        throw error;
    }
}

//============== This Method use for Wait Until Element is Hidden ==============//
async waitForHidden(locator: Locator, elementName: string): Promise<void> {
    try {
        Logger.info(`Waiting for '${elementName}' to be hidden`);

        await locator.waitFor({ state: 'hidden' });

        Logger.success(`'${elementName}' is now hidden`);
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        Logger.error(`Failed while waiting for '${elementName}' to be hidden. ${message}`);
        throw error;
    }
}

//============== This Method use for Wait Until Element is Attached ==============//
async waitForAttached(locator: Locator, elementName: string): Promise<void> {
    try {
        Logger.info(`Waiting for '${elementName}' to be attached`);

        await locator.waitFor({ state: 'attached' });

        Logger.success(`'${elementName}' is now attached`);
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        Logger.error(`Failed while waiting for '${elementName}' to be attached. ${message}`);
        throw error;
    }
}

//============== This Method use for Wait Until Element is Detached ==============//
async waitForDetached(locator: Locator, elementName: string): Promise<void> {
    try {
        Logger.info(`Waiting for '${elementName}' to be detached`);

        await locator.waitFor({ state: 'detached' });

        Logger.success(`'${elementName}' is now detached`);
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        Logger.error(`Failed while waiting for '${elementName}' to be detached. ${message}`);
        throw error;
    }
}

//============== This Method use for Wait Until URL ==============//
async waitForURL(url: string): Promise<void> {
    try {
        Logger.info(`Waiting for URL '${url}'`);

        await this.page.waitForURL(url);

        Logger.success(`Successfully navigated to '${url}'`);
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        Logger.error(`Failed while waiting for URL '${url}'. ${message}`);
        throw error;
    }
}

//============== This Method use for Wait Until Page Load State ==============//
async waitForLoadState(
    state: 'load' | 'domcontentloaded' | 'networkidle' = 'load'
): Promise<void> {
    try {
        Logger.info(`Waiting for page load state '${state}'`);

        await this.page.waitForLoadState(state);

        Logger.success(`Page reached '${state}' state`);
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        Logger.error(`Failed while waiting for page load state '${state}'. ${message}`);
        throw error;
    }
}

//============== This Method use for Reload Page ==============//
async reloadPage(): Promise<void> {
    try {
        Logger.info(`Reloading current page`);

        await this.page.reload();

        Logger.success(`Successfully reloaded current page`);
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        Logger.error(`Failed to reload current page. ${message}`);
        throw error;
    }
}

//============== This Method use for Navigate Back ==============//
async goBack(): Promise<void> {
    try {
        Logger.info(`Navigating back`);

        await this.page.goBack();

        Logger.success(`Successfully navigated back`);
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        Logger.error(`Failed to navigate back. ${message}`);
        throw error;
    }
}

//============== This Method use for Navigate Forward ==============//
async goForward(): Promise<void> {
    try {
        Logger.info(`Navigating forward`);

        await this.page.goForward();

        Logger.success(`Successfully navigated forward`);
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        Logger.error(`Failed to navigate forward. ${message}`);
        throw error;
    }
}

//============== This Method use for Get Page Title ==============//
async getTitle(): Promise<string> {
    try {
        Logger.info(`Getting page title`);

        const title = await this.page.title();

        Logger.success(`Successfully retrieved page title`);

        return title;
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        Logger.error(`Failed to get page title. ${message}`);
        throw error;
    }
}

//============== This Method use for Get Current URL ==============//
async getURL(): Promise<string> {
    try {
        Logger.info(`Getting current page URL`);

        const url = this.page.url();

        Logger.success(`Successfully retrieved current page URL`);

        return url;
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        Logger.error(`Failed to get current page URL. ${message}`);
        throw error;
    }
}

//============== This Method use for Drag And Drop ==============//
async dragAndDrop(
    sourceLocator: Locator,
    targetLocator: Locator,
    sourceElement: string,
    targetElement: string
): Promise<void> {
    try {
        Logger.info(`Dragging '${sourceElement}' to '${targetElement}'`);

        await sourceLocator.dragTo(targetLocator);

        Logger.success(`Successfully dragged '${sourceElement}' to '${targetElement}'`);
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        Logger.error(`Failed to drag '${sourceElement}' to '${targetElement}'. ${message}`);
        throw error;
    }
}

//============== This Method use for Take Screenshot ==============//
async takeScreenshot(path: string): Promise<void> {
    try {
        Logger.info(`Taking screenshot`);

        await this.page.screenshot({
            path,
            fullPage: true
        });

        Logger.success(`Successfully captured screenshot`);
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        Logger.error(`Failed to capture screenshot. ${message}`);
        throw error;
    }
}

//============== This Method use for Get Element Count ==============//
async getCount(locator: Locator, elementName: string): Promise<number> {
    try {
        Logger.info(`Getting count of '${elementName}'`);

        const count = await locator.count();

        Logger.success(`Successfully retrieved count of '${elementName}'`);

        return count;
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        Logger.error(`Failed to get count of '${elementName}'. ${message}`);
        throw error;
    }
}

//============== This Method use for Upload File ==============//
async uploadFile(
    locator: Locator,
    filePath: string,
    elementName: string
): Promise<void> {
    try {
        Logger.info(`Uploading file to '${elementName}'`);

        await locator.setInputFiles(filePath);

        Logger.success(`Successfully uploaded file to '${elementName}'`);
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        Logger.error(`Failed to upload file to '${elementName}'. ${message}`);
        throw error;
    }
}

//============== This Method use for Accept Alert ==============//
async acceptAlert(): Promise<void> {
    try {
        Logger.info(`Waiting for alert`);

        const dialog = await this.page.waitForEvent('dialog');

        Logger.info(`Alert Message: ${dialog.message()}`);

        await dialog.accept();

        Logger.success(`Alert accepted successfully`);
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        Logger.error(`Failed to accept alert. ${message}`);
        throw error;
    }
}

//============== This Method use for Dismiss Alert ==============//
async dismissAlert(): Promise<void> {
    try {
        Logger.info(`Waiting for alert`);

        const dialog = await this.page.waitForEvent('dialog');

        Logger.info(`Alert Message: ${dialog.message()}`);

        await dialog.dismiss();

        Logger.success(`Alert dismissed successfully`);
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        Logger.error(`Failed to dismiss alert. ${message}`);
        throw error;
    }
}

//============== This Method use for IFRAME Handling ==============//
async getFrameLocator(frameSelector: string): Promise<any> {
    Logger.info(`Getting iframe: ${frameSelector}`);
    return this.page.frameLocator(frameSelector);
}

//============== This Method use for Click inside IFRAME ==============//
async frameClick(frameSelector: string, locator: string, elementName: string): Promise<void> {
    try {
        Logger.info(`Clicking '${elementName}' inside iframe`);

        await this.page.frameLocator(frameSelector).locator(locator).click();

        Logger.success(`Successfully clicked '${elementName}' inside iframe`);
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        Logger.error(`Failed to click '${elementName}' inside iframe. ${message}`);
        throw error;
    }
}

//============== This Method use for New Tab Handling ==============//
async openNewTab(): Promise<Page> {
    Logger.info(`Waiting for new tab to open`);

    const [newPage] = await Promise.all([
        this.page.context().waitForEvent('page'),
    ]);

    Logger.success(`New tab opened`);
    return newPage;
}

//============== This Method use for Switch Tab ==============//
async switchToTab(index: number): Promise<Page> {
    Logger.info(`Switching to tab index: ${index}`);

    const pages = this.page.context().pages();
    const targetPage = pages[index];

    Logger.success(`Switched to tab index: ${index}`);
    return targetPage;
}

//============== This Method use for Close Current Tab ==============//
async closeTab(): Promise<void> {
    Logger.info(`Closing current tab`);

    await this.page.close();

    Logger.success(`Tab closed successfully`);
}

//============== This Method use for Retry Action ==============//
async retryAction(action: Function, retries: number = 2): Promise<void> {
    let lastError: any;

    for (let i = 0; i <= retries; i++) {
        try {
            await action();
            return;
        } catch (error) {
            lastError = error;
            Logger.info(`Retry attempt ${i + 1} failed`);
        }
    }

    Logger.error(`Action failed after ${retries + 1} attempts`);
    throw lastError;
}

}