import type { Request, Response } from 'express';
import { Offer } from '../models/index.ts';
import { generateSixDigitCode } from '../utils/generateCode.util.ts';

export class OffersController {
  public async createOffer(req: Request, res: Response) {
    const { name, discountPercentage } = req.body ?? {};

    if (
      typeof name !== 'string' ||
      name.trim().length < 1 ||
      name.trim().length > 255 ||
      typeof discountPercentage !== 'number' ||
      !Number.isInteger(discountPercentage) ||
      discountPercentage < 1 ||
      discountPercentage > 100
    ) {
      return res.status(400).json({ message: 'invalid offer data' });
    }

    try {
      const offer = await Offer.create({
        name: name.trim(),
        code: generateSixDigitCode(),
        discountPercentage,
        isUsed: false,
      });

      res.status(201).json(offer);
    } catch (error) {
      res.status(500).json({ message: 'internal server error' });
    }
  }

  public async getAvailableOffers(_req: Request, res: Response) {
    try {
      const offers = await Offer.findAll({
        attributes: ['id', 'name', 'code', 'discountPercentage', 'isUsed'],
        where: { isUsed: false },
        order: [['id', 'ASC']],
      });

      res.status(200).json(offers);
    } catch (error) {
      res.status(500).json({ message: 'internal server error' });
    }
  }
}