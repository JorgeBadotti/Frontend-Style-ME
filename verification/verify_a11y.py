from playwright.sync_api import sync_playwright
import time

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        # 1. Login
        print("Navigating to Login...")
        page.goto("http://localhost:3000/#/login")
        # Wait for any content to load
        page.wait_for_load_state("networkidle")

        print("Clicking Login button...")
        # The login button text is likely "Login" inside a Button component
        try:
            page.click("button[type='submit']")
        except:
            print("Could not find submit button, trying text='Login'")
            page.click("text=Login")

        # Wait for navigation
        print("Waiting for navigation...")
        time.sleep(2)

        # 2. Go to Profile
        print("Navigating to Profile...")
        page.goto("http://localhost:3000/#/profile")
        time.sleep(2)

        # Verify Edit Avatar Button
        print("Verifying Profile Screen...")
        edit_btn = page.locator("button[aria-label='Edit avatar']")
        if edit_btn.count() > 0:
            print("SUCCESS: Found button with aria-label='Edit avatar'")
            print(edit_btn.first.evaluate("el => el.outerHTML"))
        else:
            print("FAILURE: Did not find button with aria-label='Edit avatar'")
            # Fallback to find it by class to debug
            print("Dumping all buttons on page:")
            btns = page.locator("button")
            for i in range(btns.count()):
                print(f"Button {i}: {btns.nth(i).evaluate('el => el.outerHTML')}")

        page.screenshot(path="verification/profile_screen.png")
        print("Screenshot saved to verification/profile_screen.png")

        # 3. Go to Shopping Bag
        print("Navigating to Shopping Bag...")
        page.goto("http://localhost:3000/#/bag")
        time.sleep(2)

        # Verify Back and Favorite Buttons
        print("Verifying Shopping Bag Screen...")
        back_btn = page.locator("button[aria-label='Go back']")
        fav_btn = page.locator("button[aria-label='Add to favorites']")

        if back_btn.count() > 0:
            print("SUCCESS: Found button with aria-label='Go back'")
            print(back_btn.first.evaluate("el => el.outerHTML"))
        else:
            print("FAILURE: Did not find button with aria-label='Go back'")

        if fav_btn.count() > 0:
            print("SUCCESS: Found button with aria-label='Add to favorites'")
            print(fav_btn.first.evaluate("el => el.outerHTML"))
        else:
            print("FAILURE: Did not find button with aria-label='Add to favorites'")

        page.screenshot(path="verification/shopping_bag_screen.png")
        print("Screenshot saved to verification/shopping_bag_screen.png")

        browser.close()

if __name__ == "__main__":
    run()
