import {
  sqftToAcres,
  mowMinutes,
  airQuality,
  yee_ha,
  slope
} from "../src/lab4.js";

describe("Lab 4 – Practice Midterm", function () {

  it("converts square feet to acres (3 cases)", function () {
    expect(sqftToAcres(43560)).toBeCloseTo(1, 6);
    expect(sqftToAcres(87120)).toBeCloseTo(2, 6);
    expect(sqftToAcres(21780)).toBeCloseTo(0.5, 6);
  });

  it("calculates mowing minutes (3 lawns)", function () {
    expect(mowMinutes(10, 10, 5)).toBeCloseTo(20, 6);
    expect(mowMinutes(20, 10, 10)).toBeCloseTo(20, 6);
    expect(mowMinutes(5, 8, 2)).toBeCloseTo(20, 6);
  });

  it("computes each air quality category", function () {
    expect(airQuality(25)).toBe("Good");
    expect(airQuality(75)).toBe("Moderate");
    expect(airQuality(125)).toBe("Unhealthy for Sensitive Groups");
    expect(airQuality(175)).toBe("Unhealthy");
    expect(airQuality(250)).toBe("Very Unhealthy");
    expect(airQuality(350)).toBe("Hazardous");
  });

  it("yee_ha covers all branches", function () {
    expect(yee_ha(3)).toBe("Yee");
    expect(yee_ha(7)).toBe("Ha");
    expect(yee_ha(21)).toBe("Yee Ha");
    expect(yee_ha(1)).toBe("Nada");
  });

  it("calculates slope for 3 lines", function () {
    expect(slope(0, 0, 2, 2)).toBeCloseTo(1, 6);
    expect(slope(0, 0, 4, 2)).toBeCloseTo(0.5, 6);
    expect(slope(1, 5, 3, 1)).toBeCloseTo(-2, 6);
  });

});
